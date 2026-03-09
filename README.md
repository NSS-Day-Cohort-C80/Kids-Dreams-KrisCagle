# Events and Debugging Assessment

Time to assess how well you have learned to use the debugging tools in Chrome Dev Tools, and writing click event listeners. This application is to show kids with illnesses and the memories the would like to make. Celebrities sign up to help kids make memories.

> 🧨 Make sure you answer the vocabulary and understanding questions at the end of this document before notifying your coaches that you are done with the project

## Event Listeners to Create

1. When the kid name is clicked, it should display their wish.
1. When the celebrity name is clicked, it should display their sport.
1. The pairings list should should contain the pairing in the following format.
    ```html
    {child name} will be making memories with {celebrity name}, a {celebrity sport} star, by {child wish}
    ```

Below is an animation showing how the application should look when complete and how the event listeners should work.

<img src="./images/debugging-events-assessment.gif" width="700px">

## Setup

Your instruction team will provide a link for you to create your assessment repository. Once your repo is created, clone it to your machine.

1. Make sure you are in your `workspace` directory.
1. `git clone {github repo SSH string}`.
1. `cd` into the directory it creates.
1. `code .` to open the project code.
1. Use the `serve` command to start the web server.
1. Open the URL provided in Chrome.

Make sure your Developer Tools are open at all times while working on this project. Use the messages provided in the Console to determine what code needs to be fixed or implemented, and use breakpoints in the Sources tab to step through your code as you debug.

## Vocabulary and Understanding

Before you click the "Complete Assessment" button on the Learning Platform, add your answers below each question and make a commit.

1. When a child is clicked on in the browser, which module contains the code that will execute on that event happening? Can you explain the algorithm of that logic?
   >Inside the Kids.js module. Kids() renders the ordered list (ol) on main.js. This holds a list item for each child along with data-type"child" and data-id. This tells us which kid was clicked. Once clicked the document.addEventListener runs, the code then grabs the element clicked with event.target and is stored in clicked. it checks the clicked dataset type which is === to child, this ensures that it only runs for kids in the list. next  the clicked kids id is converted to a number. Then it loops through the children array to find each kid that matches the clicked kid id. When it finds a match it builds a message with window.alert using kid.name and kid.wish. Then return stops the click handler.
2. In the **Pairings** module, why must the `findCelebrityMatch()` function be invoked inside the `for..of` loop that iterates the kids array?
   > I believe it is because each child needs a different celebrity so the matched celebrity depends on the current kid being processed. It must be called inside the loop to compute the correct celebrity for each kid. If it were called outside the loop it would only run once and not create a unique match for each kid.
3. In the **CelebrityList** module, can you describe how the name of the sport that the celebrity plays can be displayed in the window alert text?
  > In CelebrityList each item includes a data-sport attribute that stores the celebrity's sport. When a celebrity is clicked the click handler gets the clicked li, then reads the sport, That value is inserted into the window.alert along with the text.   
4. Can you describe, in detail, the algorithm that is in the `main` module?
   > Import Pairings, Celebrities, Kids from their respective modules
   >set mainContainer in the dom
   >Create HTML strings with applicationHTML for Kids() Celebrities() Pairings()
   >Assign the combined strings to container.innerHTML so it renders on the webpage.
