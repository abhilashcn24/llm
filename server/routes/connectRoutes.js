import express from "express";
import {
  sendInvite,
  getInvites,
  respondInvite,
  getConnections,
} from "../controllers/connectController.js";

const router = express.Router();

router.post("/invite", sendInvite);
router.get("/invites", getInvites);
router.post("/respond", respondInvite);
router.get("/connections", getConnections);

export default router;
