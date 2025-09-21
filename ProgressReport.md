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

# [Day 3](https://www.loom.com/share/77304287506c44f380be66da86eaf524)

### Completed Tasks

- Finish UI 90%
- Basic Routing Added
- Better file organization
- Modular Desing
- Proper Authentication and SignIn Page
- Signin/Signout functionality

### Notes / ToDo for Future Days

- Finish UI to 100% _(Tabling and reflecting real data from database)_
- Fetching data from Database using TRPC
- SignOut Button to be moved to google profile tab
- Table function with `TanStack`
- Loading State
- Learn when to migrate and push into database
- Figure out appropriate schema for the project
- ~~Figure out how to push data into the database <-- _Try to reverse engineer from scaffold how it works_~~
- ~~Routing between DashboardPage and MainPage and AuthenticationPage~~
- ~~Google Authentication (Disord authentiation currently and its disabled)~~
- ~~Make usable authentication page~~
- ~~Finish UI to 100% _(For features like starring base you can just not implement unless main function finished)_~~

## Personal Thoughts

Satisfied with how the frontend currently looks. Still some missing componets like the google tab but for now I want to try and focus on tabling next. Routing finished, try to use `<Link hred="">` to frontend redirects or use `userRouter` for more flexibility if required. Proper sign-in finished, didn't really understand exactly how it works with the predefined function but basically the `signin` page simply runs the function and the await from the server is controlled from `app/page.tsx` file. It just checks if the user has a session and if not redirect them to sign in. I've learned the proper file strucuture to accomodate **File Based Routing** and reorganized my files to look much better. I might have forgot to commit some things in different branches but oh well.

Originally when I redirected the page towards the google signin, I used this `<Link href="/api/auth/signin">` which does work but you have to press another button to go select a google account. I tried to bypass it at first with `<Link href="/api/auth/signin/google">` but this gave an error and then the current solution is a better one since its automatically handled. I don't really understand how auth works, just that it has been configured in the project to function as intended which is amazing.

A large part of time at first was used to try and figure out how exactly TRCP interacts between the backend and frontend. With my knowledge of _express.js_, it seems to simplify the calls required when communicating between the two containers while keeping it typesafe which supposedly makes it easier but with a little complexity (i.e. I have to learn a new library). From what I have messed around, `src/server/api/routers/post.ts` is where you handle backend calls. `publicProcedure` and `privateProcedure` is dependent if you are a verified user? This is all from the [video](https://www.youtube.com/watch?v=S6rcrkbsDI0) I watched. If you check the `hello` call, you can find it being used at `testPage.tsx` and sort of see how it works. Incase you are wondering what the `z` is, its shorthand for a kinda long piece of code which simply just does type validation on the input received. I still need to learn the synthax to figure out how exactly I can update the database which uses `.mutate` instead of a `.query`. You can use some of the sample queries and mutations in `post.ts`.

Remember to add the new google environment var into vercel for deployment since ours is local `GOOGLE_CLIENT_ID` and the secret as well.

## Resources:

- https://www.youtube.com/watch?v=S6rcrkbsDI0

# Day 4

Too tired

# [Day 5](https://www.loom.com/share/8d7f936599d14852ba36a096d452057f)

### Completed Tasks

- Basic table layout with `TanTable`
- Create and Fetch Bases
- Formatting new Schema
- Table Formatting

### Notes / ToDo for Future Days

- Finish UI to 100% _(Tabling and reflecting real data from database)_
- SignOut Button to be moved to google profile tab
- Loading State
- Learn when to migrate and push into database
- Finish CRUD then start on the special features
- Create View
- Delete option when right click on a cell
- Edit Cells
- Filters and Group
- Hide columns
- ~~Table function with `TanStack`~~
- ~~Figure out appropriate schema for the project~~
- ~~Fetching data from Database using TRPC~~

## Personal Thoughts

Very bare bones [setup](https://www.youtube.com/watch?v=bExHLN0W91c) for clarity on TanStack Tables. Mostly used AI to help me get started with making CRUD operations and translating from SQL to Prsima Synthax. What took the most time was figuring out how TRPC works in the first place which was apparently a challenge. What i've done was created a new router `baseRouter` to keep all the base operations in that router specifically. The operations can then be found in `base.ts`. When you add a new router, you have to update `root.ts` of the new router. Then after that, you can start doing calls to the database from the frontend using ONLY SOME commands such as `useSuspenseQuery()` for CLIENT CODE. Server code is considered server if it contains special commands that are considered **server only** like `.query()` when fetching from a database. Anything without `"use client"` is essentially considered server.

Once you done that, you need to make sure that your current session is not lost for the logged user when refreshing or doing anything. This is where you make sure you use `<HydrateClient>` and `prefretch()` (Which is server only command). Hydrate updates the data live and `prefetch()` retains the session during refresh.

Learning TanStack table took a while since I've never made a real table in HTML and at first seemed a bit overwhelming. A large portion was also taken just reviewing database proeprties and stuff. I also manually pushed some data in the database to get sample data going.

`faker.js` works on `<Table>` component but i haven't implemented it yet to the actual tables since I'm just working on being able to access bases based on the user you are. Randomly generated data seem to be easy to do so just making the functions to do it.

# [Day 6](https://www.loom.com/share/48832b4dbf9e413ba2e80af45bc1b1f9)

### Completed Tasks

- Create base
- Update Base
- Rename Base
- Delete Base

### Notes / ToDo for Future Days

- Finish UI to 100% _(Tabling and reflecting real data from database)_
- SignOut Button to be moved to google profile tab
- Loading State
- Learn when to migrate and push into database
- Finish CRUD then start on the special features
- Create View
- Delete option when right click on a cell
- Edit Cells
- Filters and Group
- Hide columns
- ~~Table function with `TanStack`~~
- ~~Figure out appropriate schema for the project~~
- ~~Fetching data from Database using TRPC~~

## Personal Thoughts

Had work today so didn't feel like learning or doing something complex. So I opted to just do some easier part of the code that I had to do instead. I just finished coding bases thats all. I need to figure out a more optimized approach to load in data since sending the query to the online database and waiting for feedback takes a while. I borrowed a lot of components from `Shadcn` which sort of made overlapping buttons but oh well. As long as its labeled properly it should be fine. Next day is gonna be another tiring day so not sure if i will be able to optimize my tabling or think of how to do it lol.

# [Day 7](https://www.loom.com/share/dc609bc5517042998968c48155728d33)

### Completed Tasks

- Some Optimistic Updates
- Display Tables + Required CRUD
- Add Rows
- Routing to carry baseid
- Organize Code

### Notes / ToDo for Future Days

- Finish UI to 100% _(Tabling and reflecting real data from database)_
- SignOut Button to be moved to google profile tab
- Loading State
- Learn when to migrate and push into database
- Finish CRUD then start on the special features
- Create View
- Delete option when right click on a cell
- Edit Cells
- Filters and Group
- Hide columns

## Personal Thoughts

The entire day felt like I was fighting my code so wasn't the happiest. The challening part was first figuring out how optimistic updates worked, then it was creating hooks for a cleaner organization for creating queries to the db. Then it was figuring out how to create placeholder data for the table together with its cells which i will have to optimize at some point. A lot of it takes so long because I dont know what the best practice or common practices are to create these and then there is just the large amount of code that I have to learn because I'm not familiar with working with the methods and trying to decipher this component library i imported which I will have to modify to fit the look of the table I want. Then there is the typesafe issues that I stumble as I code which makes me slowdown. So annoying. Then theres me getting confused with so much files i need open at a time.

I hate this backend shit bro. Anyway Ill have to create optimistic updates for the creation of things which shouldnt be that hard? knowing how to cache it will be hard for the big creates maybe i can try a split it (dk how). The next step is to integrate faker.js and adding columns whilst also figuring out styling.

# Day 8

## Changes

Just some small fixes since deployment isnt working
ran `npx @next/codemod@canary next-async-request-api` for deployment issues
Refer to this [thread](https://github.com/vercel/next.js/discussions/80494)
