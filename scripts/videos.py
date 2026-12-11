"""Render the course's original captioned video lessons using Pillow and FFmpeg."""
import json
from pathlib import Path
import subprocess
import tempfile
from PIL import Image, ImageDraw, ImageFont
import sys
import math
import os
import re
import shutil
import wave

OUT = Path("public/videos")
OUT.mkdir(exist_ok=True)
FONTS = Path("/usr/share/fonts/truetype/dejavu")
W, H = 768, 432
VOICE = os.environ.get("EMPURR_ESPEAK") or shutil.which("espeak-ng")
VOICE_DATA = os.environ.get("EMPURR_VOICE_DATA")

def font(size, bold=False):
    return ImageFont.truetype(str(FONTS / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")), size)

def wrap(draw, text, typeface, width):
    rows, row = [], ""
    for word in text.split():
        next_row = (row + " " + word).strip()
        if row and draw.textlength(next_row,font=typeface)>width:
            rows.append(row)
            row=word
        else:
            row=next_row
    return "\n".join(rows+[row])

def frame(topic, tag, heading, body, example, page, pages, path):
    image = Image.new("RGB",(W,H),"#211440")
    draw = ImageDraw.Draw(image)
    draw.ellipse((551,-118,1000,293),fill="#332060")
    draw.ellipse((630,260,870,496),fill="#3b2670")
    draw.polygon([(683,44),(654,88),(677,88),(669,117),(703,70),(680,70)],fill="#ffda64")
    draw.text((43,32),"EMPURRÃOZINHO    /    "+topic["ch"].upper(),font=font(14,True),fill="#c8b1fd")
    draw.rounded_rectangle((43,76,725,392),radius=20,fill="#f6f2ff")
    draw.text((69,98),tag,font=font(14,True),fill="#6a45c9")
    block=wrap(draw,heading,font(29,True),616)
    draw.multiline_text((69,125),block,font=font(29,True),fill="#281d48",spacing=4)
    y=128+39*len(block.splitlines())
    draw.multiline_text((69,y),wrap(draw,body,font(20),610),font=font(20),fill="#4d4069",spacing=7)
    if example:
        text=wrap(draw,example,font(17,True),610)
        yy=max(y+108,345-22*(len(text.splitlines())-1))
        draw.multiline_text((69,yy),text,font=font(17,True),fill="#6240bb",spacing=3)
    draw.rounded_rectangle((43,407,725,413),radius=3,fill="#563a93")
    draw.rounded_rectangle((43,407,43+int(682*page/pages),413),radius=3,fill="#cfadfe")
    image.save(path)

def timestamp(seconds):
    return f"{seconds//3600:02}:{seconds//60%60:02}:{seconds%60:02}.000"

def pronounce(text):
    words = {"×":" vezes ", "÷":" dividido por ", "−":" menos ", "=":" igual a ", "→":" depois ", "°":" graus "}
    units = {"cm²":"centímetros quadrados","cm³":"centímetros cúbicos","m²":"metros quadrados","m³":"metros cúbicos",
             "dm³":"decímetros cúbicos","mm":"milímetros","cm":"centímetros","dm":"decímetros","dam":"decâmetros",
             "hm":"hectômetros","km":"quilômetros","m":"metros","mL":"mililitros","L":"litros","mg":"miligramas","g":"gramas","kg":"quilogramas"}
    for mark,spoken in words.items():
        text=text.replace(mark,spoken)
    return re.sub(r"(?<!\w)("+"|".join(re.escape(u) for u in units)+r")(?!\w)",
                  lambda match: units[match[0]],str(text))

def voice_clip(text, path):
    cmd=[VOICE,"-v","pt-br","-s","164","-w",str(path)]
    if VOICE_DATA:
        cmd.append("--path="+VOICE_DATA)
    subprocess.run(cmd+[pronounce(text)],check=True)
    with wave.open(str(path),"rb") as wav:
        return wav.getparams(),wav.readframes(wav.getnframes())

def render(topic, folder):
    slides=[("VIDEOAULA",topic["title"],"Explore a missão do começo, com uma explicação e um exemplo por conceito.","Acompanhe o raciocínio no seu ritmo.",7)]
    for c in topic["concepts"]:
        slides.append(("ENTENDA O CONCEITO",c["title"],c["explain"],c["summary"],15))
        q=c["example"]
        slides.append(("EXEMPLO GUIADO",c["title"],q["prompt"],"Pense antes de avançar.",14))
        slides.append(("CONFERINDO A SOLUÇÃO",c["title"],q["reason"],"Resposta: "+q["answer"],16))
    slides.append(("SUA VEZ",topic["title"],"Volte à missão e experimente as atividades de treino para colocar as ideias em prática.","Um pequeno empurrão para grandes aprendizagens!",8))
    vid, vtt, poster=[OUT/(topic["id"]+suffix) for suffix in (".mp4",".vtt",".webp")]
    names, subs, offset, audio_parts=[], ["WEBVTT",""], 0, []
    for i,(tag,title,body,note,duration) in enumerate(slides):
        img=folder/f"{topic['id']}-{i}.png"
        frame(topic,tag,title,body,note,i+1,len(slides),img)
        if i==0:
            Image.open(img).resize((384,216),Image.Resampling.LANCZOS).save(poster,quality=86)
        if VOICE:
            params, pcm=voice_clip(title+". "+body+" "+note,folder/(topic["id"]+f"-{i}.wav"))
            bytes_per_second=params.framerate*params.sampwidth*params.nchannels
            duration=max(duration,math.ceil(len(pcm)/bytes_per_second+0.65))
            audio_parts.append(pcm+b"\0"*(duration*bytes_per_second-len(pcm)))
        names.extend([f"file '{img.name}'",f"duration {duration}"])
        subs.extend([f"{timestamp(offset)} --> {timestamp(offset+duration)}", title+". "+body+" "+note,""])
        offset+=duration
    names.append(names[-2])
    listing=folder/(topic["id"]+".txt")
    listing.write_text("\n".join(names)+"\n")
    vtt.write_text("\n".join(subs),encoding="utf-8")
    cmd=["ffmpeg","-v","error","-y","-threads","1","-f","concat","-safe","0","-i",str(listing)]
    if VOICE:
        audio=folder/(topic["id"]+"-lesson.wav")
        with wave.open(str(audio),"wb") as wav:
            wav.setparams(params)
            wav.writeframes(b"".join(audio_parts))
        cmd.extend(["-i",str(audio),"-c:a","aac","-b:a","42k"])
    subprocess.run(cmd+["-vf","fps=6,format=yuv420p","-c:v","libx264","-preset","ultrafast","-crf","23","-threads","1",
                    "-movflags","+faststart","-t",str(offset),str(vid)],check=True)
    print(topic["id"],offset,flush=True)
    return offset

with tempfile.TemporaryDirectory(prefix="emp-videos-") as folder:
    durations={t["id"]:render(t,Path(folder)) for t in json.load(sys.stdin)}
    Path("public/data/video-durations.js").write_text("export const durations="+json.dumps(durations)+";\n")
