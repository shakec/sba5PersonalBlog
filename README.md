# sba5PersonalBlog

## About the App
This is a simple blog app that allows for post creation and editing. It's only a single page——vertical layout——but very easy to navigate, so the UX is there for there at the bare minimum. Sorry folks, no image uploads yet.

## Instructions on Usage
Type in your title and your description, neither can be left empty or an error message will display. Afterwards, click post and see your post populate underneath. You may edit your post in which it will disapear from the feed and re-establish itself in the top form section where you can edit both title and description content and hit the CTA to re-post.

## Development Process
To help me I created an question and answer session with siri (feeding it the module content in full) to guide me through the project and help get to the conclusion on my own, only providing the code when I ask for it and aiding me in syntax and mispellings——because that's the hard part. With that done, I started with building the HTML file structure then went immediately to the logic. Here I laid out what I was supposed to do in comments, then went to work defining the variables and then:
1. form event listener function
2. local storage, checking to see if there are posts already saved and display them
3. post container event listener
4. post forEach
5. formatting, slight refactoring, and syntax because some things weren't working.
6. styling with bootstrap, which I can do quick styles even though I really wanted to style it better.

## Issues and/or Features not Present
~~I think the error messaging for the title input field isn't what it should be~~ never mind I fixed it! And I would have liked to tighten the UX more by having the form separated from the posts like on a different screen or something.
