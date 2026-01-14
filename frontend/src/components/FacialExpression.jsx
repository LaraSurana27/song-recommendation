import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios"

export default function FacialExpression({ setsongs }) {
  const videoRef = useRef();
  const [mood, setMood] = useState("");

  // Load face-api models
  const loadModels = async () => {
    const MODEL_URL = "/models";
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
  };

  // Start Webcam
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Webcam access error:", err));
  };

  // Detect mood when clicking Start Listening
  const detectMood = async () => {
    const detections = await faceapi
      .detectAllFaces(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      )
      .withFaceExpressions();

    if (!detections.length) {
      console.log("No face detected");
      return;
    }

    let best = { expression: "", value: 0 };

    for (const [expression, value] of Object.entries(
      detections[0].expressions
    )) {
      if (value > best.value) best = { expression, value };
    }

    setMood(best.expression);

    axios.get('http://localhost:3000/songs?moos=${expression}')
    .then(response =>{
      console.log(response.data)
      setsongs(response.data.songs)
    })
  };

  useEffect(() => {
    loadModels().then(startVideo);
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <video
        ref={videoRef}
        autoPlay
        muted
        style={{ width: "300px", borderRadius: "20px" }}
      />

      <br />

      <button
        onClick={detectMood}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          borderRadius: "10px",
          background: "#7c3aed",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Start Listening
      </button>

      {mood && (
        <p style={{ marginTop: "10px", fontWeight: "600" }}>
          Detected Mood: {mood}
        </p>
      )}
    </div>
  );
}
