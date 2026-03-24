import { match } from "node:assert";
import {makeRequest, createGroup} from "./helpers/request.mjs";

import { error } from "node:console";

//#region API URLS
const baseURL = 'https://batlearena.onrender.com';
const regTeamURL = `${baseURL}/teams`;
const matchURL = `${baseURL}/matches`;

const team = process.env.TEAM;
const password = process.env.PW;
const names = process.env.NAMES;
//#endregion

//START
const userConfig = {
    "name": team,
    "members": names,
    "password": password,
}

let token = process.env.TOKEN;
let matchID = process.env.MATCHID;

// setup th team
if (token === "") {
    let response = await createGroup(`${regTeamURL}`, "POST", userConfig);
    // result
    console.log(response);
    token = response.token;
    console.log("Token:", token);
}

let response = null;

// start a match
if (matchID === null) {
    console.log(`Starting match...`);
    response = await makeRequest(`${matchURL}`, "POST", token);
    console.log(response);
    matchID = response.matchId;
}

// join match
if (matchID) {
    const joinMatchURL = `${baseURL}/matches/${matchID}/join`;
    response = await makeRequest(`${joinMatchURL}`, "POST", token);
}



console.log(`Match ID: ${matchID}`);
