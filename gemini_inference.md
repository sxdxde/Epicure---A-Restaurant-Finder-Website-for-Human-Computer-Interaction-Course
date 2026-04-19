HCI EXAM & IMPLEMENTATION REFERENCE GUIDE
=========================================

================================================================================
SECTION 1: MASTER LIST OF PRINCIPLES & GUIDELINES
================================================================================

--- Cognitive & Behavioral Psychology ---
1. Mental Models: Users base predictions on past experiences; design must match their belief system.
2. Mental Model Inertia: Users resist changing established habits (e.g., QWERTY keyboard).
3. Skeuomorphism: Digital UI elements mirror real-world counterparts to reduce cognitive load.
4. Von Restorff Effect (Isolation Effect): Distinctive items are most likely to be remembered.
5. Visceral Reactions: Split-second aesthetic judgements determine user abandonment or loyalty.
6. Dual-Coding Theory: Pairing words with images aids recall because brain processes both channels.
7. Psychology of Persuasion (Cialdini): Influencing behavior via Reciprocity, Authority, Scarcity, Liking, and Social Proof.

--- Famous Design Laws ---
8. Miller's Law (Digit Span): Short-term memory holds 7 ± 2 chunks of information.
9. Primacy & Recency Effect (Serial Position): Items at the start and end of a list are remembered best.
10. Fitts' Law: Target acquisition time depends on distance to the target and its size (Large + Close = Fast).
11. Hick-Hyman Law: Decision time increases logarithmically with the number of choices.
12. Power Law of Practice: Time to complete a task decreases linearly with practice (log-log scale), reaching a saturation plateau.
13. Pareto Principle (80/20 Rule): 80% of effects come from 20% of causes (or 20% features used 80% of the time).
14. Zipf's Law (Principle of Least Effort): People naturally choose the path of least resistance; the most frequent word/action should be the easiest.
15. Jakob's Law: Users spend most of their time on *other* sites and expect yours to work the same way.
16. Tesler's Law (Conservation of Complexity): Every system has irreducible complexity; if removed from the user, it burdens the developer.
17. Aesthetic-Usability Effect: Attractive interfaces are perceived to be more usable.

--- Foundation Interaction Styles ---
18. Command Language (CLI): High cognitive load (recall), fast for experts.
19. Form Fill-in: Low cognitive load (recognition), guides via predefined rules.
20. Menu Selection: Low load, structures decision making.
21. Direct Manipulation (WYSIWYG): Visible objects, physical reversible actions (e.g., drag and drop).

--- Gestalt Principles of Perception ---
22. Closure: Brain fills in missing gaps to perceive a complete shape.
23. Common Region: Elements enclosed by a boundary are grouped.
24. Proximity: Close elements are perceived as a single group.
25. Common Fate: Elements moving in the same direction form a group.
26. Symmetry: Symmetrical elements are viewed as unified and pleasing.
27. Similarity: Elements with similar visual traits (color/shape) are related.
28. Figure/Ground: Brain separates objects from background.
29. Continuity: Eye naturally follows lines or curves.

--- Shneiderman's 8 Golden Rules ---
30. Strive for Consistency
31. Enable Frequent Users to Use Shortcuts
32. Offer Informative Feedback
33. Design Dialogs to Yield Closure
34. Permit Easy Reversal of Actions
35. Offer Error Prevention/Handling
36. Support Internal Locus of Control
37. Reduce Short-Term Memory Load

--- Nielsen's 10 Usability Heuristics ---
38. Visibility of System Status
39. Match Between System and Real World
40. User Control and Freedom 
41. Consistency and Standards
42. Error Prevention
43. Recognition Rather Than Recall
44. Flexibility and Efficiency of Use
45. Aesthetic and Minimalist Design
46. Help Users Recognize, Diagnose, and Recover from Errors
47. Help and Documentation

--- Principles of Good Web Design & Usability Rules ---
48. Don't Make Users Think: Navigation should be completely intuitive.
49. Krug's First Law: Avoid squandering users' patience; don't ask for data right away.
50. F-Pattern Scanning: Focus main content left/top; users scan, they don't read.
51. Alphabetical Sorting is Dead: Sort by logical sequences (size, frequency) unless it falls under known-items (states/names).
52. Reset Buttons Must Die: Accidental clicks destroy work; only use for repeated large form-filling.
53. Universal Design: Design for all (Equitable, Flexible, Simple, Perceptible, Tolerance for error, Low physical effort, Accessible Size).
54. Asimov/Raskin's 3 Laws of Interaction Design: Do no harm to user's work, don't waste user's time, remain humane.

================================================================================
SECTION 2: IMPLEMENTATION GUIDE (PRINCIPLE -> CONCRETE APPLICATION)
================================================================================

[1] Mental Models / Jakob's Law
- What it is: Users carry expectations from other apps. 
- Implementation: Put the logo in the top-left (links to Home). Put the cart in the top-right. Blue underlined text = link.
- Example: E-commerce app using the standard 'Shopping Cart' icon instead of a 'Sack' or 'Bag'.

[2] Von Restorff (Isolation) / Aesthetic-Usability
- What it is: Distinct items are remembered; beautiful items are seen as easy to use.
- Implementation: Use whitespace heavily. Make the primary Call-To-Action (CTA) button a contrasting, vibrant color (e.g., green "Submit" on a minimal white background). Red for destructive actions.
- Example: A pricing page where the 'Pro' tier is slightly larger and colored differently to isolate it.

[3] Dual-Coding / Psychology of Shapes & Colors
- What it is: Text + Visuals = Better retention. Shapes and colors evoke subconscious feelings.
- Implementation: Pair textual labels with icons (e.g., a gear icon next to "Settings"). 
- Color Guide: Blue (Trust/Corporate), Red (Action/Stop), Green (Go/Nature), Yellow (Warning/Focus).
- Shape Guide: Circles (Community/Infinity), Squares/Triangles (Stability/Structural).

[4] Miller's Law (7±2) & Chunking
- What it is: Short-term memory is limited.
- Implementation: Group phone numbers (xxx-xxx-xxxx) and credit cards (xxxx-xxxx-xxxx-xxxx). Limit top navigation to 5-7 items max.

[5] Primacy & Recency Effect
- What it is: First and last items are remembered.
- Implementation: In a menu, put the most important actions at the top (e.g., File, Home) and standard exit actions at the bottom (Logout, Quit). Hide the middle items or make them secondary.

[6] Fitts' Law
- What it is: Fast clicking requires big targets close to the cursor.
- Implementation: Make CTA buttons large (especially on mobile touch screens). Extend link clickable areas to the entire bounding box, not just the text.

[7] Hick-Hyman Law
- What it is: Too many choices = decision paralysis.
- Implementation: Break complex processes into multi-step wizards. Instead of a 20-item dropdown, group items into broader categories, then subcategories.

[8] Pareto Principle (80/20) & Zipf's Law (Least Effort)
- What it is: Focus on the vital few features.
- Implementation: Make the 20% of features that 80% of users use visually dominant. Hide advanced/niche features in a "More" menu or Advanced Settings.

[9] Error Prevention (Nielsen / Shneiderman / Raskin) 
- What it is: Don't let users make mistakes. Don't lose their data.
- Implementation: Disable 'Submit' until all fields are valid. Autosave drafts. Force users to type "DELETE" before trashing a high-stakes file. NEVER use "Reset" buttons next to "Submit" buttons on web forms. 
- Example: Mac's Caps Lock password field indicator showing `⇪` inside the input box to prevent login errors.

[10] Closure & Feedback (Shneiderman / Nielsen)
- What it is: Users need to know their action succeeded.
- Implementation: After adding an item, show a temporary toast notification "Item added to cart". Use progress bars (or skeletons) for loading times > 1s.

[11] Scanning, Attention & The F-Pattern
- What it is: Users don't read; they scan left-to-right, top-to-bottom.
- Implementation: 
  - Text: Use bullet points, bold keywords, short headlines (BBC style: ~5 words, front-load keywords).
  - Layout: Put high-priority content above the fold (users spend 80% viewing time here).
  - Left-Lean: Users spend 69% of time looking at the left half. Put navigation/menus on the left.

[12] Psychology of Persuasion
- What it is: Methods to prompt user action.
- Implementation:
  - Scarcity: "Only 2 rooms left!" (Booking.com).
  - Reciprocity: "Download our free e-book".
  - Social Proof: "Join 10,000+ developers".
  - Authority: "Trusted by Microsoft & Google".

[13] Gestalt Applications
- What it is: Controlling UI structure visually without adding actual lines/boxes.
- Implementation:
  - Proximity: Put a label directly above a text field (closer to it than to the previous field).
  - Common Region: Wrap related form fields in a subtle gray background box.
  - Figure/Ground: Use modal popups with a semi-transparent dark background (overlay) to focus attention on the modal.

[14] Universal Design & Accessibility (WAI)
- What it is: Accessible to all without adaptation.
- Implementation: 
  - Blindness: Always use `alt` tags on images. Allow skipping to main content.
  - Deafness: Provide transcripts & captions for video.
  - Motor: Ensure full keyboard navigation (Tab-key should highlight elements logically).
  - Low Vision: Don't use color *alone* to convey meaning (add asterisks or text). Ensure high contrast. Provide scalable fonts.

================================================================================
SECTION 3: THE ULTIMATE DESIGN CHECKLIST
================================================================================

Run this checklist when designing ANY interface:

[ ] 1. First Impression (5-Second Rule)
  - Is the company logo prominent?
  - Does the tagline make the purpose clear immediately?
  - Is the primary call-to-action (CTA) isolated, large, and contrasting?

[ ] 2. Layout & Organization
  - Is the most critical information above the fold?
  - Is navigation easy to locate (left or top)?
  - Is the layout utilizing the F-Pattern / Left-heavy bias?
  - Is there ample whitespace to reduce cognitive load?
  - Have I grouped related items using proximity / common region (Gestalt)?

[ ] 3. Reading & Content (Don't Make Users Think)
  - Are paragraphs broken down into bullet points?
  - Are headlines short (5 words limit) and front-loaded with strong keywords?
  - Is jargon removed? (Use simple, plain language).

[ ] 4. Forms & Input
  - Are labels close to their inputs?
  - Did I remove the "Reset" / "Cancel" buttons if they aren't absolutely necessary?
  - Are options sorted logically (e.g., sizes S, M, L) instead of alphabetically?
  - Are there clear error prevention rules (e.g., password masking toggle, disabled buttons)?

[ ] 5. Feedback & Navigation
  - Is there immediate visible feedback for every action (hover states, loaders, success toasts)?
  - Can the user clearly tell *where they are* in the system?
  - If it's a long process, is it broken into a wizard?
  - Is there an easy "Emergency Exit" (Undo, Back, easy Cancel)?

[ ] 6. Accessibility & Universal Design
  - Will a colorblind person still understand the UI? (Contrast checked? Identifiers other than color used?)
  - Do all images have alt text?
  - Can I navigate the entire page efficiently using just the `Tab` key?
  - Are interactive targets large enough for touch? (Fitts' Law).

================================================================================
SECTION 4: MNEMONICS, CATEGORIES & GROUPINGS
================================================================================

1. THE 5 E's OF USABILITY
- Easy to Learn
- Easy to remember
- Effective to Use
- Efficient to Use
- Enjoyable to Use

2. NIELSEN'S 10 HEURISTICS (Visibility, Match, Control, Consistency, Error Prevention, Recall, Efficiency, Minimalist, Error Recovery, Help)
Mnemonic: "Very Many Cats Can Eat Rats Efficiently, Making Excellent Hunters"
- Visibility of system status
- Match between system/real world
- Control and freedom for user
- Consistency and standards
- Error prevention
- Recognition rather than recall
- Efficiency and flexibility
- Minimalist and aesthetic design
- Error recovery (Diagnose/recover)
- Help & documentation

3. SHNEIDERMAN'S 8 GOLDEN RULES
- Strive for consistency
- Shortcuts for frequent users
- Feedback
- Closure to dialogs
- Reversal of actions (Undo)
- Error handling
- Locus of control (User in charge)
- Memory load reduced

4. GESTALTS PRINCIPLES OF PERCEPTION (The whole is other than the sum of parts)
- Closure (Reification)
- Common Region
- Proximity (Emergence)
- Common Fate
- Symmetry
- Similarity
- Figure and Ground
- Continuity

5. RASKIN'S (ASIMOV) 3 LAWS OF INTERACTION DESIGN
1. Do no harm to user's work / prevent data loss.
2. Do not waste the user's time / automate what can be automated.
3. Be humane / respect physical and cognitive limits.

6. NORMAN'S FUNDAMENTALS
- Affordance (What do the object's properties allow? e.g. Handle = pull)
- Visibility (Can I see the state?)
- Mapping (Control-to-Effect mapping, e.g. Up arrow = move up)
- Feedback (What happened?)
- Constraints (Restricting bad paths)
- Consistency (Similar tasks = similar operations)

7. CIALDINI'S 6 PRINCIPLES OF PERSUASION
- Reciprocity
- Authority
- Liking
- Social Proof
- Scarcity
- Consistency/Commitment

8. 7 PRINCIPLES OF UNIVERSAL DESIGN
1. Equitable Use
2. Flexibility in Use
3. Simple and Intuitive Use
4. Perceptible Information
5. Tolerance for Error
6. Low Physical Effort
7. Size and Space for Approach and Use

9. USER EVALUATION METRICS (Useful = Usability + Utility)
Useful: Allows user to accomplish task.
Usable: Enables task in pleasurable, simple, effective manner.
Used: Product is actually accepted and used.

10. USER TYPES & HELP SYSTEMS
- Command Assistance (Unix man): For Experts needing recall.
- Context Sensitive (Tooltips): For Quick reference.
- Online Tutorials: For Beginners learning basics.
- Wizards: Step-by-step for infrequent or complex tasks.
- Adaptive Help (Models user level: Stereotype, Quantification, Overlay).
