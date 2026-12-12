# Homepage animation browser verification

The production export was checked in Windows Chrome at [127.0.0.1:3037](http://127.0.0.1:3037/). The desktop scroll captures used 1672 × 941, the accordion measurements used 1440 × 900, and the touch captures used 390 × 844.

final result: passed

## 1. Project accordion

Before the fix, one steady BLEU hover generated one React selection and no repeated target changes. GSAP updated the inline custom properties and Chrome rendered intermediate widths. The update still looked abrupt when several frames fell between samples. A baseline run measured a 142 ms frame gap and a 207 px width change between adjacent samples. Simulated reduced motion reproduced a direct jump to the final widths and removed both scroll curtains.

`ExpandingImageAccordion.tsx` now drives desktop flex-grow directly from its current value over 850 ms with `power3.inOut`. React sets selection and accessibility state. CSS supplies the initial ENIAC layout and each visual layer has its own animated style. The mouse handler tracks real pointer movement across the accordion and ignores same-coordinate updates as panels resize. Narrow desktop previews respond to a mouse, and touch layouts retain tap controls. Both cover images are decoded before the accordion applies a selection.

Chrome sampled both bounds about every 50 ms. This run produced the following intermediate values. Rapid redirects, leaving the row, keyboard selection, and touch taps also passed. Frame intervals varied while the browser recordings were running.

| Time after hover | ENIAC width | BLEU width |
|---:|---:|---:|
| 0 ms | 595.59 px | 189.52 px |
| 353 ms | 515.33 px | 269.78 px |
| 401 ms | 454.55 px | 330.56 px |
| 464 ms | 353.67 px | 431.44 px |
| 506 ms | 297.56 px | 487.55 px |
| 606 ms | 217.08 px | 568.03 px |
| 853 ms | 189.52 px | 595.59 px |

[Before trace](evidence/accordion-before.json) · [After trace](evidence/accordion-after.json) · [Intermediate screenshots](evidence/accordion-frames.jpg) · [Browser recording](evidence/accordion-browser.webm)

## 2. Hero to Projects

The previous mask clipped the backdrop alone, and the curve flattened continuously as its height approached zero. `HomeScroll.tsx` now pins a viewport-sized stage. `HomeCurve.tsx` draws a shared SVG path for the mask and gold edge. The mask applies to the complete incoming scene, and its heading and cards rise together behind the curve. The portrait and workshop drift at separate speeds. The original hero arc supplies the starting shape and illumination.

From 25% to 50% to 75%, the desktop crown moved from y=610.19 px to 391.37 px to 173.49 px. At 75% the crown remained 59.26 px above the right edge. The portrait had moved −190.62 px at that point and the workshop had moved −45.89 px. At equivalent progress in reverse, the SVG path and layer coordinates matched. Browser hit tests confirmed the outgoing scene above the edge and Projects beneath it. The comparison uses the supplied demonstration recording and the portfolio's real artwork.

[Screenshots at all five progress points and in reverse](evidence/hero-curtain-frames.jpg) · [Motion reference comparison](evidence/hero-reference-comparison.jpg) · [Browser recording](evidence/hero-curtain-browser.webm) · [Measurements](evidence/hero-curtain-measurements.json)

## 3. Projects to Contact

The former Contact divider and photograph were painted as a backdrop effect. The shared stage now applies the same SVG mask and edge to the Contact photograph, heading, details, and signoff. At 25%, 50%, and 75%, the Contact crown matched the Projects crown at the same progress. The curve rose through 610.19 px, 391.37 px, and 173.49 px from the viewport top. At 75% the outgoing projects foreground had moved −162.38 px and its backdrop −30.36 px. Both directions matched on desktop and phone. The hero scroll cue, Contact shortcut, and Return to top links reached their sections.

[Contact screenshots at all five progress points and in reverse](evidence/contact-curtain-frames.jpg) · [Both curtains on phone](evidence/phone-curtains.jpg) · [Browser recording](evidence/contact-curtain-browser.webm) · [Measurements](evidence/contact-curtain-measurements.json)

## 4. Cover photographs

The previous expanded image had a capped 16:9 box, feathered masks, and a second blurred copy that filled the unused space. The expanded image now covers the panel with `object-fit: cover` and the existing focal position for each project. The narrow and wide files remain the approved compositions. The panel and expanded image boxes measured the same size for every cover. Chrome confirmed the existing 2560 × 1440 files loaded. A delayed BLEU asset kept the previous selection in place until the images were ready.

[The five covers and an in-motion frame](evidence/full-bleed-covers.jpg) · [Browser recording and reframing](evidence/accordion-browser.webm) · [Cover measurements](evidence/cover-measurements.json)

## Approved compositions

The settled Hero and Contact keep the approved photographs, typography, copy, colors, and layout. The visual comparison uses earlier settled captures at the same dimensions. The production build and TypeScript checks passed.

[Before and after design captures](evidence/approved-designs.jpg)
