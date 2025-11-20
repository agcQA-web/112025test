import React from "react";

interface TestProps {
  className?: string;
  headers?: {
    text: string;
    color: string;
  }[];
}

const Test = ({ 
  className = "w-[200px] h-[120px]",
  headers = [
    { text: "Header 1", color: "#bd2424" },
    { text: "Header 1", color: "#e20a0a" },
    { text: "Header 1", color: "#631b1b" }
  ]
}: TestProps) => {
  return (
    <div className={className}>
      {headers.map((header, index) => (
        <h1 
          key={index}
          className="text-4xl font-extrabold tracking-tight h-[40px] text-white"
          style={{ color: header.color }}
        >
          {header.text}
        </h1>
      ))}
    </div>
  );
};

export default Test;
