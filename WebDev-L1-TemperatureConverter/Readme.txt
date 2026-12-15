Temperature Converter (Readme)

An interactive web tool that converts temperatures between Celsius, Fahrenheit and Kelvin, with real-time input validation.

Built with HTML5, CSS3 and vanilla JavaScript. No frameworks or libraries.

Features
Numeric input field that rejects non-numeric text with an error message
Input unit selector (Celsius, Fahrenheit or Kelvin) using radio buttons
All three units shown at the same time after each conversion
Convert button (pressing Enter also works)
Results with correct unit labels (°C, °F, K)
Absolute zero check: shows a friendly message for values below -273.15 °C, -459.67 °F or 0 K
Centred, responsive layout with clear labels
Extras
Live thermometer that rises and falls with the temperature
Colours shift from icy blue to red depending on how hot or cold it is
Snow falls below 0 °C and embers rise at 35 °C and above
Animated count-up of the results
Validation as you type, and old results clear when the input changes
Project structure
temperature-converter/
├── index.html   # page structure
├── style.css    # styling and animations
├── script.js    # validation and conversion logic
└── README.md
How to run
Keep the three files in the same folder.
Open index.html in any modern browser (Chrome, Edge, Firefox, Safari).
