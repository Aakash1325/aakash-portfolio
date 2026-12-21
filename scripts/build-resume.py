"""Build the one-page A4 resume with embedded fonts and clickable credentials."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
import shutil
ROOT=Path(__file__).resolve().parents[1]
for name,file in [('Body','GoogleSans-Regular.ttf'),('Bold','GoogleSans-Semibold.ttf'),('Heading','InstrumentSans-Regular.ttf')]:
 pdfmetrics.registerFont(TTFont(name,str(ROOT/'resume/fonts'/file)))
pdfmetrics.registerFontFamily('Body',normal='Body',bold='Bold')
W,H=A4; M=40; width=W-2*M; y=H-34
out=ROOT/'resume/Aakash_Resume.pdf';c=canvas.Canvas(str(out),pagesize=A4)
c.setTitle('Aakash P | Product Designer');c.setAuthor('Aakash P')
styles={
 'name':ParagraphStyle('name',fontName='Heading',fontSize=27,leading=32,alignment=0,textColor=HexColor('#17261e')),
 'role':ParagraphStyle('role',fontName='Body',fontSize=14,leading=18,alignment=0,textColor=HexColor('#246b51')),
 'contact':ParagraphStyle('contact',fontName='Body',fontSize=8.8,leading=12,alignment=0,textColor=HexColor('#33483d')),
 'body':ParagraphStyle('body',fontName='Body',fontSize=9.6,leading=13,textColor=HexColor('#1c2b23')),
 'small':ParagraphStyle('small',fontName='Body',fontSize=8.8,leading=12,textColor=HexColor('#33483d')),
 'left':ParagraphStyle('left',fontName='Body',fontSize=9.6,leading=13,alignment=0,textColor=HexColor('#1c2b23')),
 'heading':ParagraphStyle('heading',fontName='Heading',fontSize=12,leading=16,textColor=HexColor('#17261e')),
}
def p(text,style='body',gap=4,indent=0):
 global y
 obj=Paragraph(text,styles[style]);_,h=obj.wrap(width-indent,800)
 obj.drawOn(c,M+indent,y-h);y-=h+gap

def section(text):
 global y
 y-=8;p(text,'heading',5);c.setStrokeColor(HexColor('#cbd5ce'));c.setLineWidth(.5);c.line(M,y+2,W-M,y+2);y-=3

def role(title,date,company):
 global y
 p('<b>'+title+'</b>','left',2);p(company,'left',2);p(date,'left',3)
def link(text,url):return '<link href="'+url+'" color="#246b51"><u>'+text+'</u></link>'
base='https://aakash1325.github.io/aakash-portfolio/'
p('Aakash P','name',3)
p('Product Designer','role',8)
p('Coimbatore, India &nbsp; '+link('aakashh.contact@gmail.com','mailto:aakashh.contact@gmail.com')+' &nbsp; '+link('+91 63816 59522','tel:+916381659522'),'left',3)
p(link('Portfolio · aakash1325.github.io/aakash-portfolio',base)+' &nbsp; '+link('LinkedIn · designeraakash01','https://www.linkedin.com/in/designeraakash01/'),'contact',10)
p('I design the screens apparel and trade teams use to read reports, manage billing, and find suppliers. I map the decisions behind each task, prototype them in Figma, and work with developers through delivery.',gap=5)
p('Open to freelance engagements and full-time Product Designer or UI/UX opportunities where I can contribute and grow.','small',2)
section('Experience')
role('Junior Designer','Jul 2026 – Present','Jeevan Infotech India Pvt. Ltd.')
for t in [link('<b>FITTEX.</b>',base+'projects/fittex.html')+' Designed the live apparel ERP website. Within the existing software, designed new screens and redesigned selected dashboards, reports, forms, and billing interfaces.',link('<b>NutaLink.</b>',base+'projects/nutalink.html')+' Sole UI/UX designer for this company-owned agricultural network. Created interactive prototypes and implemented the responsive frontend. The product is in testing.','<b>Kamblis.</b> Co-designed a B2B marketplace from scratch, built responsive interfaces and helped test the live site with 15 colleagues and 7 customers. '+link('View case study',base+'projects/kamblis.html'),link('<b>Toodhu.</b>',base+'projects/toodhu.html')+' Co-designed business collaboration interfaces with another designer.','Translated requirements into task flows, reusable Figma components, and interface states. Worked with developers on responsive behavior and implementation details.']:
 p('• &nbsp; '+t,gap=3)
y-=4
role('UI/UX Designer','Nov 2025 – Feb 2026','Vidmagin Innovations Pvt. Ltd.')
p('Designed responsive websites and organized product information into layouts visitors could scan.',gap=7)
role('UI/UX Designer Intern','Jul 2025 – Nov 2025','E-Sutra Technologies Pvt. Ltd.')
p('Created web and mobile user flows, wireframes, and Figma prototypes. Collaborated with developers on delivery.',gap=0)
section('Selected independent work')
p('<b>FlyingRoots</b> · Agro-food trade website concept',gap=3)
p('Designed and built a searchable seven-category ingredient catalogue. Separate buyer and supplier forms validate entries and show editable previews. Enquiries stay in the browser.',gap=3)
p(link('Read the case study',base+'projects/flyingroots.html')+' &nbsp; '+link('Explore the working concept','https://aakash1325.github.io/flyingroots/'),'small',0)
section('Skills')
p('<b>Product design</b> · Information architecture, interaction design, responsive UI, wireframing, prototyping',gap=3)
p('<b>Tools and delivery</b> · Figma auto layout, components and variants, developer handoff, HTML, CSS, JavaScript fundamentals, AI-assisted prototyping',gap=0)
section('Education and training')
p('<b>Bachelor of Computer Applications</b> · KG College of Arts and Science, Coimbatore · May 2024','small',3)
p('<b>UI/UX Design Professional Course</b> · FITA Academy','small',0)
section('OpenAI Academy credentials')
p(link('Applied AI Foundations','https://oaiacademy.credential.net/82bcfa50-ee4a-4ed3-89e4-b4092f31ea6e')+' &nbsp; · &nbsp; '+link('Agents and Workflows','https://oaiacademy.credential.net/e6b02872-3d81-4173-9058-8097324086ff'),'small',2)
p(link('Apply AI at Work Pathway Completion','https://oaiacademy.credential.net/b415a5e0-71a5-4a67-b473-2890ed3c3ca0'),'small',2)
p('OpenAI Academy · December 2026','small',0)
assert y>=28, f'Content exceeds bottom margin: {y}'
c.save()
for name in ['Aakash_P_Product_Designer_Resume.pdf','Aakash_P_Resume.pdf']:shutil.copyfile(out,ROOT/'resume'/name)
print('Built one-page resume; bottom content position:',round(y,1))
