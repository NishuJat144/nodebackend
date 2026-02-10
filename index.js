// console.log("Chai or Code");
// import dotenv
require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

// Variable to extract github data
const githubData  = {
  "login": "NishuJat144",
  "id": 189050755,
  "node_id": "U_kgDOC0Svgw",
  "avatar_url": "https://avatars.githubusercontent.com/u/189050755?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/NishuJat144",
  "html_url": "https://github.com/NishuJat144",
  "followers_url": "https://api.github.com/users/NishuJat144/followers",
  "following_url": "https://api.github.com/users/NishuJat144/following{/other_user}",
  "gists_url": "https://api.github.com/users/NishuJat144/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/NishuJat144/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/NishuJat144/subscriptions",
  "organizations_url": "https://api.github.com/users/NishuJat144/orgs",
  "repos_url": "https://api.github.com/users/NishuJat144/repos",
  "events_url": "https://api.github.com/users/NishuJat144/events{/privacy}",
  "received_events_url": "https://api.github.com/users/NishuJat144/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 1,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-11-19T21:24:43Z",
  "updated_at": "2026-02-10T10:17:26Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter' , (req , res) => {
    res.send("nishujaat144");
})

app.get('/Login' , (req , res) => {
    res.send("<h1>Please Login at Chai or Code</h1>");
})

app.get('/chai' , (req , res) => {
    res.send("<h2> Chai or Code </h2>")
})

// Get github data
app.get('/github' , (req , res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

