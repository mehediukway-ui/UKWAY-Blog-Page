import React, { useEffect, useState } from "react";
import axios from "../../utils/axios";

const ImageDisplay = ({ url, className }: any) => {
  const [image, setImage] = useState<string>("");
  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await axios.get(`${url}`, {
          responseType: "arraybuffer",
        });
        const buffer = Buffer.from(response.data, "binary").toString("base64");
        const imageDataUrl = `data:image/png;base64,${buffer}`;
        setImage(imageDataUrl);
      } catch (error) {
        console.error("Error fetching image:", error);
      }
    };
    fetchImage();
  }, []);

  return <img src={image} alt="Uploaded" className={`${className} `} />;
};

export default ImageDisplay;
