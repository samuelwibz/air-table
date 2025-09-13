# Day 1
### Completed Tasks
- Setup T3 project
- Setup vercel deployment
- setup Prisma PostGreSQL Database on Vercel
- Pushed example schema onto the online database (temporary)
- UI Progress 40% (Fashboard and Mainpage)
- [Icon Library](https://www.radix-ui.com/icons) imported and used
- Some custom svg directly taken from AirTable website (Logo)

## Notes / ToDo for Future Days
- Finish UI to 100% *(For features like starring base you can just not implement unless main function finished)*
- Table function with `TanStack`
- Routing between DashboardPage and MainPage and AuthenticationPage
- Learn when to migrate and push into database
- Figure out how to push data into the database
- Figure out appropriate schema for the project
- Google Authentication (Disord authentiation currently and its disabled) 

## Personal Thoughts
Starting the project took a lot longer than expected due to the many new libraries that I am infamiliar with. I have remember how to use PostGreSQL since I haven't touched it in so long since uni and never have worked with it in a personal project. At first I thought of using Docker to host the database server but couldn't figure it out; however this doesn't matter since turns out I had to host it on vercel anyway. This [video](https://www.youtube.com/watch?v=d5x0JCZbAJs) greatly helped with my initial setup and to understand what is going on. I'm going to try and just create the proper frontend for now since that is what I am most familiar with for now. Scaffold the schema of the database and backend calls for later when I cross that bridge. Despite having to learn many new things, not discouraged but atually enjoying learning the new tech. *No points of frustration as of yet*

The .env file is important is thats where your secret is stored and your database api. You can view your database[ online](https://console.prisma.io/cmfi7outl014hy5flso3xj3ku/cmfi7uxdm0157y5flvood8q9m/cmfi7uxdm0158y5flvzp5ime0/studio#view=schema) or simply `pnpm db:studio`

When I created the Vercel Database, I simply copied the newly generated `DATABASE_URL` and its other content into my `.env` file since everything else has been kindly setup by T3. Will figure out queries later on.

## Resources:
- https://www.youtube.com/watch?v=d5x0JCZbAJs
- https://www.youtube.com/watch?v=_ER9jHiylAo

<!-- # Day 2 -->