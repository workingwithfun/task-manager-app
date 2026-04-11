import { db } from "../services/firebaseAdmin.js";
import { Timestamp } from "firebase-admin/firestore"; // if using firebase-admin
export const getTasks = async (req, res) => {
  try {
      const snapshot = await db
      .collection("tasks")
      .where("userId", "==", req.user.uid)
      .get();

    const tasks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const createTask = async (req, res) => {
  try {
    const { title, description = "", dueDate } = req.body;

    const newTask = {
      title,
      description,
      completed: false,
      userId: req.user.uid,
      createdAt: Timestamp.now(),        // <--- store as Firestore Timestamp
      dueDate: dueDate ? Timestamp.fromDate(new Date(dueDate)) : null, // optional
    };

    const docRef = await db.collection("tasks").add(newTask);

    res.json({
      id: docRef.id,
      ...newTask
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {

    const { id } = req.params;
    const { completed } = req.body;

    await db.collection("tasks").doc(id).update({
      completed
    });

    res.json({ success: true });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {

    const { id } = req.params;

    await db.collection("tasks").doc(id).delete();

    res.json({ success: true });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
