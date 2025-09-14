# [Day 1](https://www.loom.com/share/b786b947e04d4a3eb9e44038975254ed)

### Completed Tasks

- Setup T3 project
- Setup vercel deployment
- setup Prisma PostGreSQL Database on Vercel
- Pushed example schema onto the online database (temporary)
- UI Progress 40% (Fashboard and Mainpage)
- [Icon Library](https://www.radix-ui.com/icons) imported and used
- Some custom svg directly taken from AirTable website (Logo)

## Notes / ToDo for Future Days

- Finish UI to 100% _(For features like starring base you can just not implement unless main function finished)_
- Table function with `TanStack`
- Routing between DashboardPage and MainPage and AuthenticationPage
- Learn when to migrate and push into database
- Figure out how to push data into the database
- Figure out appropriate schema for the project
- Google Authentication (Disord authentiation currently and its disabled)

## Personal Thoughts

Starting the project took a lot longer than expected due to the many new libraries that I am infamiliar with. I have remember how to use PostGreSQL since I haven't touched it in so long since uni and never have worked with it in a personal project. At first I thought of using Docker to host the database server but couldn't figure it out; however this doesn't matter since turns out I had to host it on vercel anyway. This [video](https://www.youtube.com/watch?v=d5x0JCZbAJs) greatly helped with my initial setup and to understand what is going on. I'm going to try and just create the proper frontend for now since that is what I am most familiar with for now. Scaffold the schema of the database and backend calls for later when I cross that bridge. Despite having to learn many new things, not discouraged but atually enjoying learning the new tech. _No points of frustration as of yet_

The .env file is important is thats where your secret is stored and your database api. You can view your database[ online](https://console.prisma.io/cmfi7outl014hy5flso3xj3ku/cmfi7uxdm0157y5flvood8q9m/cmfi7uxdm0158y5flvzp5ime0/studio#view=schema) or simply `pnpm db:studio`

When I created the Vercel Database, I simply copied the newly generated `DATABASE_URL` and its other content into my `.env` file since everything else has been kindly setup by T3. Will figure out queries later on.

## Resources:

- https://www.youtube.com/watch?v=d5x0JCZbAJs
- https://www.youtube.com/watch?v=_ER9jHiylAo

# [Day 2](https://www.loom.com/share/741ef1dfa14c48db8029df8530042eb6)

### Completed Tasks

- MainPage mostly done except for tabling feature and some extra buttons
- DashBoardPage mostly done except for requiring to add basic placeholder data
- UI about 70%, just need essential features before being able to 100%
- Google Authentication

## Notes / ToDo for Future Days

- Finish UI to 100% _(For features like starring base you can just not implement unless main function finished)_
- Table function with `TanStack`
- Routing between DashboardPage and MainPage and AuthenticationPage
- Learn when to migrate and push into database
- Figure out how to push data into the database <-- _Try to reverse engineer from scaffold how it works_
- Figure out appropriate schema for the project
- ~~Google Authentication (Disord authentiation currently and its disabled)~~
- Make usable authentication page

## Personal Thoughts

About 4 hours of work done just touching up the UI and also figuring out authentication. Still a lot I don't know quite yet about authentication but the important thing is that I got it to work with the scaffold code so I can work from there to reverse engineer some stuff. The setup required for this is from [here](https://console.cloud.google.com/) to manage OAuth. There is a bit regarding defining what data to collect but not sure if I need to configure it or not. This [guy](https://www.youtube.com/watch?v=ot9yuKg15iA) talked about it pretty extensively.

Frontend UI elements are still missing but don't have to make a big deal since I can just import from a component library to make my life easier.

Once I understand how to store the data appropriately, I can put in some buttons that lets the user accesss their account in the page and log out.

## Resources:

- https://www.youtube.com/watch?v=mBHzob0WYuc&t=258s
- https://www.youtube.com/watch?v=2skJTEzFCsM&ab_channel=DarwinTech
