import express from "express";
import { gettask1, gettask2, gettask3 } from "../controllers/notecontroller.js";

 export const route = express.Router();


route.get("/task1", gettask1)

route.get("/task2", gettask2)

route.get("/task3", gettask3)
