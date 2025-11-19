import React, { useEffect, useState } from "react";
import { fetchMessage } from "../api/backend";

function Message() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMessage().then(setMessage);
  }, []);

  return <p>The backend says: {message || "Loading..."}</p>;
}

export default Message;
