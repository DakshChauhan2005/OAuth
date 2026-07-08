import { config } from "dotenv";
import express from "express";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
const app = express();

config();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use(passport.initialize());
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
      // }, (accessToken, refreshToken, profile, done) => {
    },
    (_, __, profile, done) => {
      // Here, you would typically find or create a user in your database
      // For this example, we'll just return the profile
      return done(null, profile);
      // Example ----
      // User.findOrCreate({ googleId: profile.id }, function (err, user) {
      //   return cb(err, user);
      // });
    },
  ),
);

app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);
app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/",
  }),
  (req, res) => {
    console.log(req.user);
    res.send("Google authentication sucessful");
  },
);

// Actual data structure received from google

// {
//   id: '___________________________',
//   displayName: '______ ______',
//   name: { familyName: '_______', givenName: '_____' },
//   emails: [ { value: '______________@gmail.com', verified: true } ],
//   photos: [
//     {
//       value: 'https://______________________________________________________'
//     }
//   ],
//   provider: 'google',
//   _raw: '{\n' +
//     '  "sub": "______________",\n' +
//     '  "name": "Da__ ______n",\n' +
//     '  "given_name": "_____",\n' +
//     '  "family_name": "_______",\n' +
//     '  "picture": "https://___________________________________________________",\n' +
//     '  "email": "_______________@gmail.com",\n' +
//     '  "email_verified": true\n' +
//     '}',
//   _json: {
//     sub: '_______________',
//     name: '_____ _______',
//     given_name: '_____',
//     family_name: '_______',
//     picture: 'https://_________________________________________________________________',
//     email: '______________@gmail.com',
//     email_verified: true
//   }
// }


app.listen(3000, () => {
  console.log("app is listening on port 3000");
});
