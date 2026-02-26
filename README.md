# Greeting Application

A modern, visually attractive greeting web application with animated effects.

## Features

- **User Input**: Enter your name in a styled text input
- **Greeting Display**: Personalized "Hello [Name]!" message
- **3 Unique Animations**:
  - **Confetti**: Colorful falling confetti particles
  - **Party Popper**: Explosive burst from center with trails
  - **Glowing Burst**: Expanding rings with glowing particles
- **Random Animation**: Each button click triggers a randomly selected animation
- **Clean Transitions**: Animations clear properly before the next one runs
- **Responsive Design**: Works on all screen sizes
- **Centered UI**: Beautiful, modern card-based interface

## Project Structure

```
greeting-application/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── app.js          # JavaScript logic and animations
├── test.html       # Test suite for verification
├── package.json    # Project configuration
└── README.md       # This file
```

## How to Run

### Option 1: Using a Local Server (Recommended)

```bash
# Using npx (no installation needed)
npx http-server -p 3000 -o

# Or using Python
python -m http.server 3000
```

Then open http://localhost:3000 in your browser.

### Option 2: Direct File Opening

Simply double-click `index.html` to open it in your default browser.

## Running Tests

1. Start a local server:
   ```bash
   npx http-server -p 3000
   ```

2. Open http://localhost:3000/test.html in your browser

3. The test suite will automatically run and display results

## Test Cases Verified

1. ✅ Label "Enter Your Name" exists
2. ✅ Text input with placeholder "Type your name here"
3. ✅ Button labeled "Greet"
4. ✅ Greeting message container exists
5. ✅ Animation canvas exists
6. ✅ Displays "Hello [Name]" on button click
7. ✅ Greeting message becomes visible
8. ✅ Three animations defined
9. ✅ Has confetti, party popper, glowing burst
10. ✅ clearAnimation function works
11. ✅ triggerRandomAnimation function works
12. ✅ UI is centered
13. ✅ Card has visual styling
14. ✅ Animation triggers on click
15. ✅ Error message for empty name

## Technologies Used

- HTML5
- CSS3 (Flexbox, Gradients, Animations)
- Vanilla JavaScript
- Canvas API for animations
