"""Builds the Buildathon 2026 project presentation template (7 slides, 16:9)."""
import sys
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.dml import MSO_LINE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN, MSO_AUTO_SIZE
from pptx.util import Emu, Inches, Pt

HERE = Path(__file__).parent
IMG = HERE / "img"
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "deck.pptx"

FG = RGBColor(0x0F, 0x0F, 0x0F)
MUTED = RGBColor(0x6F, 0x6F, 0x74)
FAINT = RGBColor(0xA1, 0xA1, 0xA6)
ACCENT = RGBColor(0xF9, 0x73, 0x16)
SOFT = RGBColor(0xF5, 0xF5, 0xF6)
LINE = RGBColor(0xE4, 0xE4, 0xE7)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)

SANS = "Figtree"
SANS_MED = "Figtree Medium"
SANS_SEMI = "Figtree SemiBold"
PIXEL = "Geist Pixel Square"

TOTAL = 7
prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
SW, SH = 13.333, 7.5
BLANK = prs.slide_layouts[6]


# ---------- helpers ----------

def text(slide, x, y, w, h, runs, size=16, color=FG, font=SANS, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP,
         spacing=None, line=None, name=None):
    """A plain, editable text box. `runs` is a string, or a list of paragraphs,
    each a string or a list of (text, overrides) tuples."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    if name:
        tb.name = name
    tf = tb.text_frame
    tf.word_wrap = True
    tf.auto_size = MSO_AUTO_SIZE.NONE
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    paras = runs if isinstance(runs, list) else [runs]
    for i, para in enumerate(paras):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        if line:
            p.line_spacing = line
        parts = para if isinstance(para, list) else [(para, {})]
        for t, o in parts:
            r = p.add_run()
            r.text = t
            f = r.font
            f.name = o.get("font", font)
            f.size = Pt(o.get("size", size))
            f.color.rgb = o.get("color", color)
            sp = o.get("spacing", spacing)
            if sp is not None:
                r.font._rPr.set("spc", str(int(sp * 100)))
        if isinstance(para, list) and para and para[0][1].get("after"):
            p.space_after = Pt(para[0][1]["after"])
    return tb


def label(slide, x, y, w, t, color=ACCENT, align=PP_ALIGN.LEFT, size=11):
    return text(slide, x, y, w, 0.3, t.upper(), size=size, color=color, font=PIXEL, spacing=2, align=align)


def box(slide, x, y, w, h, fill=SOFT, radius=0.16, line=None, dash=False, name=None):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    s.adjustments[0] = min(0.5, radius / max(min(w, h), 0.01))
    s.shadow.inherit = False
    if fill is None:
        s.fill.background()
    else:
        s.fill.solid()
        s.fill.fore_color.rgb = fill
    if line is None:
        s.line.fill.background()
    else:
        s.line.color.rgb = line
        s.line.width = Pt(1.25)
        if dash:
            s.line.dash_style = MSO_LINE.DASH
    if name:
        s.name = name
    s.text_frame.text = ""
    return s


def pic(slide, name, x, y, w=None, h=None):
    path = IMG / name
    kw = {}
    if w is not None:
        kw["width"] = Inches(w)
    if h is not None:
        kw["height"] = Inches(h)
    p = slide.shapes.add_picture(str(path), Inches(x), Inches(y), **kw)
    p.name = name.replace(".png", "")
    return p


def wordmark(slide, x, y, size=18, align=PP_ALIGN.LEFT, w=3.0):
    """'Buildathon' with the l and h in the pixel face, as on the site. Live text."""
    parts = [("Bui", {}), ("l", {"font": PIXEL, "size": size * 1.04}), ("dat", {}), ("h", {"font": PIXEL, "size": size * 1.04}), ("on", {})]
    return text(slide, x, y, w, size / 72 * 1.4, [parts], size=size, spacing=-size * 0.04, align=align, name="Buildathon wordmark")


def chrome(slide, n, team="Team Name", project="Project Name"):
    """Header and footer shared by every slide."""
    pic(slide, "icon.png", 0.6, 0.42, h=0.42)
    wordmark(slide, 1.08, 0.44, size=19)
    text(slide, SW - 2.62, 0.5, 0.3, 0.3, "by", size=12, color=MUTED, align=PP_ALIGN.RIGHT)
    pic(slide, "studio1.png", SW - 2.24, 0.47, h=0.33)
    text(slide, 0.6, SH - 0.62, 6, 0.3, f"{team}  ·  {project}", size=10.5, color=FAINT, name="Footer team")
    text(slide, SW - 2.6, SH - 0.62, 2.0, 0.3, f"{n:02d} / {TOTAL:02d}", size=10.5, color=FAINT, font=PIXEL, spacing=1, align=PP_ALIGN.RIGHT)


def notes(slide, t):
    slide.notes_slide.notes_text_frame.text = t


def title_block(slide, kicker, title, x=0.6, y=1.45, w=8.5):
    label(slide, x, y, w, kicker)
    text(slide, x, y + 0.42, w, 1.0, title, size=40, font=SANS_SEMI, spacing=-1.2, line=0.95, name="Title")


# ---------- 1. Cover ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 1)
pic(s, "v-rainbow.png", 1.0, 1.35, w=2.35)
pic(s, "v-gear.png", 0.35, 3.55, w=1.45)
pic(s, "v-tv.png", 1.05, 5.0, w=1.9)
pic(s, "v-heart.png", 10.15, 1.35, w=1.05)
pic(s, "v-smiley.png", 11.0, 2.55, w=1.85)
pic(s, "v-picture.png", 10.2, 4.75, w=1.9)
label(s, 3.2, 2.05, 6.93, "Buildathon 2026  ·  Final demo", align=PP_ALIGN.CENTER, size=12)
text(s, 3.2, 2.5, 6.93, 1.3, "Project Name", size=72, font=SANS_SEMI, spacing=-3, align=PP_ALIGN.CENTER, line=0.9, name="Project name")
text(s, 3.2, 3.85, 6.93, 0.9, "One line on what you built and who it is for.", size=22, color=MUTED, align=PP_ALIGN.CENTER, name="Tagline")
text(s, 3.2, 4.95, 6.93, 0.4, [[("Team Name", {"font": SANS_SEMI, "color": FG}), ("   ·   Member One & Member Two", {})]],
     size=16, color=MUTED, align=PP_ALIGN.CENTER, name="Team line")
label(s, 3.2, 5.5, 6.93, "December 12–26, 2026", color=FAINT, align=PP_ALIGN.CENTER, size=11)
notes(s, "COVER\n- Project name: keep it short (one to three words).\n- Tagline: one sentence, no jargon. What it does and for whom.\n"
         "- Team line: team name and both members.\n- Keep the Buildathon and Studio1 logos as they are.\n\n"
         "Deck rules: 7 slides maximum. Present in 5 minutes. Fonts: Figtree and Geist Pixel Square (both free).")

# ---------- 2. Problem ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 2)
title_block(s, "01  ·  The problem", "What's broken today?")
items = [
    ("Who has the problem", "Be specific: students, small shops, first-time founders."),
    ("What goes wrong", "The moment it hurts. What do they try today, and why does it fall short?"),
    ("Why it matters now", "What changed that makes this worth solving this week, not someday."),
]
for i, (h, d) in enumerate(items):
    y = 3.05 + i * 1.12
    label(s, 0.6, y + 0.04, 0.6, f"0{i + 1}", size=13)
    text(s, 1.25, y, 6.6, 0.4, h, size=19, font=SANS_SEMI, spacing=-0.4)
    text(s, 1.25, y + 0.42, 6.6, 0.6, d, size=14, color=MUTED, line=1.1)
box(s, 8.55, 2.0, 4.18, 4.45, fill=SOFT, radius=0.28, name="Stat card")
label(s, 8.95, 2.4, 3.4, "By the numbers", color=MUTED)
text(s, 8.95, 2.95, 3.4, 1.3, "3 in 5", size=66, font=SANS_SEMI, spacing=-3, name="Stat")
text(s, 8.95, 4.25, 3.4, 1.0, "people we spoke to run into this every week.", size=16, color=FG, line=1.1)
text(s, 8.95, 5.55, 3.4, 0.6, "Source: 25 user interviews, December 2026", size=11, color=FAINT)
pic(s, "v-bolt.png", 12.05, 1.55, w=0.85)
notes(s, "THE PROBLEM\n- Three short points. One line each, plus a one-line detail.\n"
         "- Put your strongest number in the card on the right and say where it came from.\n- Delete the bolt if it gets in the way.")

# ---------- 3. Solution ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 3)
title_block(s, "02  ·  The solution", "Meet Project Name", w=5.6)
text(s, 0.6, 3.0, 5.6, 1.2, "One sentence on what your product does and the result people get.", size=21, color=FG, line=1.12, name="Pitch")
feats = ["Feature one, written as a benefit", "Feature two, the thing nobody else does", "Feature three, why it is easy to start"]
for i, f in enumerate(feats):
    y = 4.45 + i * 0.58
    sq = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.62), Inches(y + 0.09), Inches(0.16), Inches(0.16))
    sq.adjustments[0] = 0.2
    sq.fill.solid(); sq.fill.fore_color.rgb = ACCENT; sq.line.fill.background(); sq.shadow.inherit = False
    text(s, 0.98, y, 5.0, 0.4, f, size=16, color=FG)
box(s, 6.55, 1.55, 6.18, 4.95, fill=SOFT, radius=0.28, line=LINE, dash=True, name="Screenshot placeholder")
pic(s, "v-picture.png", 9.0, 3.05, w=1.3)
text(s, 6.55, 4.35, 6.18, 0.4, "Drop a product screenshot here", size=15, font=SANS_MED, color=MUTED, align=PP_ALIGN.CENTER)
text(s, 6.55, 4.72, 6.18, 0.4, "Right-click > Change picture, or place it over this box", size=11.5, color=FAINT, align=PP_ALIGN.CENTER)
notes(s, "THE SOLUTION\n- One-sentence pitch on the left. Three features written as benefits.\n"
         "- Replace the grey box with your best screenshot (16:10 or 4:3 fits best). Delete the box and icon after.")

# ---------- 4. How it works ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 4)
title_block(s, "03  ·  How it works", "From input to outcome", w=9)
pic(s, "v-gear.png", 11.55, 1.45, w=1.15)
steps = [
    ("Input", "What the user gives you: a question, a file, a photo, a link."),
    ("Your magic", "What happens inside: the model or logic you are proud of."),
    ("Outcome", "What the user gets back, and how fast. The moment it clicks."),
]
cw, gap, x0, y0 = (SW - 1.2 - 2 * 0.55) / 3, 0.55, 0.6, 3.05
for i, (h, d) in enumerate(steps):
    x = x0 + i * (cw + gap)
    box(s, x, y0, cw, 2.55, fill=SOFT, radius=0.26, name=f"Step {i + 1}")
    label(s, x + 0.4, y0 + 0.38, 2, f"0{i + 1}", size=14)
    text(s, x + 0.4, y0 + 0.85, cw - 0.8, 0.5, h, size=22, font=SANS_SEMI, spacing=-0.5)
    text(s, x + 0.4, y0 + 1.42, cw - 0.8, 1.0, d, size=14, color=MUTED, line=1.12)
    if i < 2:
        ar = s.shapes.add_shape(MSO_SHAPE.CHEVRON, Inches(x + cw + 0.18), Inches(y0 + 1.12), Inches(0.2), Inches(0.3))
        ar.fill.solid(); ar.fill.fore_color.rgb = RGBColor(0xC9, 0xC9, 0xCE); ar.line.fill.background(); ar.shadow.inherit = False
text(s, 0.6, 5.95, 12, 0.4, [[("BUILT WITH   ", {"font": PIXEL, "size": 11, "color": FAINT, "spacing": 2}),
                              ("Next.js  ·  Python  ·  Your model or API  ·  Your database", {})]], size=14, color=MUTED, name="Stack")
notes(s, "HOW IT WORKS\n- Three steps, left to right. Short titles, one-line details.\n"
         "- List the main tools you used on the bottom line. Keep it to one line.")

# ---------- 5. Demo ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 5)
title_block(s, "04  ·  Demo", "See it in action", w=4.4)
box(s, 5.05, 1.45, 7.68, 4.95, fill=SOFT, radius=0.28, line=LINE, dash=True, name="Demo placeholder")
pic(s, "v-tv.png", 8.2, 2.85, w=1.4)
text(s, 5.05, 4.25, 7.68, 0.4, "Screen recording or screenshot", size=15, font=SANS_MED, color=MUTED, align=PP_ALIGN.CENTER)
text(s, 5.05, 4.62, 7.68, 0.4, "Insert > Video, or drop an image over this box", size=11.5, color=FAINT, align=PP_ALIGN.CENTER)
links = [("Live demo", "yourproject.app"), ("Code", "github.com/team/project"), ("Video", "2-minute walkthrough link")]
for i, (k, v) in enumerate(links):
    y = 3.1 + i * 0.95
    label(s, 0.6, y, 4, k, color=FAINT)
    text(s, 0.6, y + 0.32, 4.1, 0.45, v, size=17, font=SANS_MED, color=FG)
notes(s, "DEMO\n- Show, do not tell. A 60 to 90 second recording is safest; live demos can fail.\n"
         "- Put the live link, code link and video link on the left so judges can try it later.")

# ---------- 6. Impact & next ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 6)
title_block(s, "05  ·  Impact and what's next", "Why it matters", w=8)
pic(s, "v-trophy.png", 11.75, 1.4, w=0.95)
metrics = [("120+", "beta sign-ups in the first week"), ("4 hrs", "saved per user, every week"), ("92%", "would use it again")]
for i, (v, k) in enumerate(metrics):
    x = 0.6 + i * 2.6
    box(s, x, 3.05, 2.35, 2.55, fill=SOFT, radius=0.26, name=f"Metric {i + 1}")
    text(s, x + 0.32, 3.4, 1.9, 0.9, v, size=40, font=SANS_SEMI, spacing=-1.5)
    text(s, x + 0.32, 4.35, 1.8, 1.0, k, size=14, color=MUTED, line=1.1)
label(s, 8.7, 3.1, 4, "Next 30 days", color=FG, size=12)
nexts = ["Ship the next most-asked-for feature", "Get the first 10 paying or active users", "Partner with one community"]
for i, n_ in enumerate(nexts):
    y = 3.6 + i * 0.68
    b = box(s, 8.7, y + 0.06, 0.24, 0.24, fill=None, radius=0.05, line=ACCENT)
    text(s, 9.15, y, 3.6, 0.6, n_, size=15, color=FG, line=1.1)
notes(s, "IMPACT AND WHAT'S NEXT\n- Three real numbers from your week: users, time saved, test results. Do not invent numbers.\n"
         "- Three concrete next steps for the next 30 days.")

# ---------- 7. Team & thank you ----------
s = prs.slides.add_slide(BLANK)
chrome(s, 7)
label(s, 0.6, 1.45, 6, "06  ·  The team")
text(s, 0.6, 1.9, 6.0, 1.4, "Thank you", size=72, font=SANS_SEMI, spacing=-3, line=0.9, name="Thank you")
text(s, 0.6, 3.3, 5.6, 1.0, "Questions? Find us at the demo table or on the Studio1 Discord.", size=19, color=MUTED, line=1.15)
text(s, 0.6, 4.55, 5.6, 0.4, [[("CONTACT   ", {"font": PIXEL, "size": 11, "color": FAINT, "spacing": 2}), ("team@email.com", {})]], size=15, color=FG)
pic(s, "v-heart.png", 1.0, 5.25, w=0.85)
pic(s, "v-smiley.png", 2.05, 5.05, w=1.0)
members = [("Member One", "Role, e.g. Full-stack", "@handle"), ("Member Two", "Role, e.g. Design and AI", "@handle")]
for i, (nm, rl, hd) in enumerate(members):
    x = 6.95 + i * 2.95
    box(s, x, 1.55, 2.75, 4.6, fill=SOFT, radius=0.28, name=f"Member {i + 1} card")
    c = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x + 0.5), Inches(1.95), Inches(1.75), Inches(1.75))
    c.fill.solid(); c.fill.fore_color.rgb = WHITE; c.line.color.rgb = LINE; c.line.width = Pt(1.25); c.shadow.inherit = False
    c.name = f"Member {i + 1} photo"
    text(s, x + 0.5, 2.68, 1.75, 0.3, "Photo", size=11, color=FAINT, align=PP_ALIGN.CENTER)
    text(s, x + 0.25, 4.0, 2.25, 0.45, nm, size=19, font=SANS_SEMI, align=PP_ALIGN.CENTER, spacing=-0.4)
    text(s, x + 0.25, 4.45, 2.25, 0.6, rl, size=13, color=MUTED, align=PP_ALIGN.CENTER, line=1.1)
    text(s, x + 0.25, 5.0, 2.25, 0.35, hd, size=12, color=FAINT, align=PP_ALIGN.CENTER)
notes(s, "TEAM AND THANK YOU\n- Teams are two people. Add a photo to each circle: right-click the circle > Format Shape > Fill > Picture.\n"
         "- Keep the contact line so judges can reach you.")

prs.core_properties.title = "Buildathon 2026 presentation template"
prs.core_properties.author = "Studio1"
prs.core_properties.subject = "Buildathon 2026 by Studio1, project presentation template (7 slides)"
prs.save(str(OUT))
print("saved", OUT)
