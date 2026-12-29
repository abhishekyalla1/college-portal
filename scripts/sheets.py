"""Run python scripts/sheets.py from the repo root with ReportLab and Node installed."""
import json
from subprocess import check_output
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.pagesizes import A4

source = "import {notes} from './src/data/notes.js'; console.log(JSON.stringify(notes))"
for note in json.loads(check_output(["node","--input-type=module","-e",source])):
    page = Canvas("public/notes/"+note["id"]+".pdf", pagesize=A4, invariant=1)
    page.setTitle(note["subject"]+" - "+note["title"])
    ink, accent = "#173337", "#ae422b"
    def line(x,y,text,font="Helvetica",size=13,color=ink):
        page.setFillColor(color)
        page.setFont(font,size)
        assert x + page.stringWidth(text,font,size) < 555
        page.drawString(x,y,text)
    line(44,783,"STUDENT NOTES     /     PRACTICE SERIES","Helvetica-Bold",10,accent)
    line(44,730,note["title"],"Times-Bold",30)
    line(44,702,note["subject"]+"    /    "+(note["semester"] or "Extra reading"))
    y=642
    for key,label in [("concept","01   KEY IDEA"),("example","02   WORKED EXAMPLE"),("question","03   TRY IT"),("answer","04   CHECK YOUR ANSWER")]:
        line(44,y,label,"Helvetica-Bold",10,accent)
        y-=27
        code=key=="example"
        rows=note[key].splitlines() if code else simpleSplit(note[key],"Helvetica",13,485)
        if code:
            page.setFillColor("#eef4f1")
            page.roundRect(44,y-20*len(rows),505,20*len(rows)+13,8,fill=1,stroke=0)
        for row in rows:
            line(58 if code else 44,y-5 if code else y,row,"Courier" if code else "Helvetica",12 if code else 13)
            y-=20
        y-=40
    assert y>48
    line(44,42,"Independent revision material    /    Not an official college handout","Helvetica",10)
    page.save()
