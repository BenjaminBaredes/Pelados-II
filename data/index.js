import {subscribeGetevent}from  "soquetic";
import fs from "fs";

let sabores = JSON.parse (fs.readFileSync("data/sabores.json", "utf-8"));
let productos = JSON.parse (fs.readFileSync("data/productos.json", "utf-8"));;

subscribeGetevent("sabores", sabores)