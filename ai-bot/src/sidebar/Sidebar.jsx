
import React, { useRef, useState,useEffect} from "react";
import {useNavigate} from "react-router-dom"
import { useForm } from "react-hook-form";
import "./sidebar.css";
import Chathist from "./Chathist";

const suggestions = [
  {
    icon: "📄",
    title: "Summarize a document",
    prompt: "Give me a summary of my uploaded document."
  },
  {
    icon: "🔍",
    title: "Find specific information",
    prompt: "Find the most important information in my documents."
  },
  {
    icon: "💡",
    title: "Explain a concept",
    prompt: "Explain the key concepts in my uploaded PDF."
  },
  {
    icon: "📝",
    title: "Generate questions",
    prompt: "Generate important questions from my documents."
  }
];

export default function Sidebar() {

  const fileref = useRef(null);
  const [chid,setchid] = useState(null);
  const [val, setval] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [flag, setflag] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      user: ""
    }
  });
  const chatEndRef = useRef(null);
  const navigate = useNavigate();
//   useEffect(() => {
//   chatEndRef.current?.scrollIntoView({
//     behavior: "smooth",
//     block: "end"
//   });
// }, [val, loading]);
  
  const query = watch("user");
  const token = localStorage.getItem("Token");
  // Upload document
  const logout = ()=>{
    const an = localStorage.removeItem('Token')
    return navigate('/login')
  }
  const uploadFile = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {

      const token = localStorage.getItem("Token");

      const response = await fetch(
        "http://localhost:1000/api/upload",
        {
          method: "PUT",
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {},
          body: formData
        }
      );

      const res = await response.json();

      if (!response.ok) {
        throw new Error(res.message || "File upload failed");
      }

      console.log(res.message);

    } catch (err) {

      console.log(err.message);

    } finally {

      e.target.value = "";

    }
  };

  // Send message to backend
  const backend = async (data) => {
    console.log(data)
    const updatedMessage = [
      ...val,
      {
        user: data.user
      }
    ];

    try {

      setLoading(true);

      const token = localStorage.getItem("Token");
      console.log(token);
      let rs;
      if(flag){
        rs = await fetch(
        `http://localhost:1000/api/rag/${chid}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(data)
        }
      );
      }
      else{
        rs = await fetch(
        `http://localhost:1000/api/test/${chid}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(data)
        }
      );
      }
      

      const res = await rs.json();

      if (!rs.ok) {
        throw new Error(res.message || "Something went wrong");
      }

      setval([
        ...updatedMessage,
        {
          AI: res.reply
        }
      ]);

      reset({
        user: ""
      });

    } catch (err) {

      console.log(err.message);

    } finally {

      setLoading(false);

    }
  };

  // New Chat
  const newChat = async () => {
    try{
      setflag(false);
      const res = await fetch('http://localhost:1000/api/newchat',{
      method:"POST",
      headers:{
        "Content-Type":"application/json","Authorization":`Bearer ${token}`
      }
    }
  )
      const rep = await res.json();
      console.log(rep);
      setchid(rep.id);
    // setval([]);
    // setFile(null);

    // reset({
    //   user: ""
    // })
  }
    catch(err){
      console.log(err.message)
    }

    setval([]);
    setFile(null);

    reset({
      user: ""
    });

  };
  useEffect(() => {
    console.log("Updated Chat ID:", chid);
}, [chid]);


  // Enter to send message
  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {

      e.preventDefault();

      handleSubmit(backend)();

    }
  };


  return (

    <div className="app-layout">

      {/* Sidebar */}

      <aside className="sidebar">

        <div className="brand">

          <div className="brand-icon">✦</div>

          <span>
            Deep Search
            <span className="brand-highlight">Doc</span>
          </span>

        </div>


        <button
          className="new-chat"
          onClick={newChat}
        >
          <span>＋</span> New Chat
        </button>


        <div className="sidebar-section">

          <p className="sidebar-label">WORKSPACE</p>

          <div className="sidebar-item active">
            <span>◈</span> Chat
          </div>

          {/* <div className="sidebar-item">
            <span>▤</span> My Documents
          </div> */}

          <div className="chat-history-section">
              <h4>Recent Chats</h4>
              <Chathist setval={setval} setchid={setchid}/>
          </div>

        </div>


        <div className="sidebar-bottom">

          <div className="user-profile">

            <div className="avatar">DSD</div>

            <div>
              <button className="logout" onClick={logout}>LOGOUT</button>
            </div>

            <span className="profile-menu"></span>

          </div>

        </div>

      </aside>


      {/* Main Content */}

       <main className="main-content">

        <header className="topbar">

          <div className="breadcrumb">
            Workspace <span>/</span> <strong>New Chat</strong>
          </div>

          <div className="topbar-right">

            <span className="status-dot"></span>

            <span>AI Engine Online</span>

            <div className="top-avatar">DSD</div>

          </div>

        </header>


        <section className="chat-home">


          {/* Hero Section */}

          {val.length === 0 && (

            <>

              <div className="hero-icon">

                <div className="hero-glow"></div>

                <span>✦</span>

              </div>


              <div className="hero-heading">

                <p className="eyebrow">
                  YOUR PERSONAL KNOWLEDGE ASSISTANT
                </p>

                <h1>
                  Chat with your <span>documents.</span>
                </h1>

                <p className="hero-description">
                  Upload your files, ask questions, and get intelligent
                  answers grounded in your own knowledge.
                </p>

              </div>


              <div className="feature-pills">

                <span>✦ RAG Powered</span>
                <span>⌁ Context Aware</span>
                <span>◈ Document Intelligence</span>

              </div>


              {/* Suggestion Cards */}

              <div className="suggestion-grid">

                {suggestions.map((item, index) => (

                  <button
                    type="button"
                    className="suggestion-card"
                    key={index}
                    onClick={() =>
                      setValue("user", item.prompt, {
                        shouldValidate: true
                      })
                    }
                  >

                    <span className="suggestion-icon">
                      {item.icon}
                    </span>

                    <strong>{item.title}</strong>

                    <span className="suggestion-arrow">↗</span>

                  </button>

                ))}

              </div>

            </>

          )}


          {/* Chat Messages */}
        <div className={`ai-res ${val.length > 0 ? "active" : ""}`}>
          {val.length > 0 && (
            <div className="response">

              {val.map((item, index) => (
                <div key={index}>

                  {(item.user || item.role==="user") && (
                    <div className="user-message">
                      <p>{item.user || item.content}</p>
                    </div>
                  )}

                  {(item.AI||item.role === "assistant") && (
                    <div className="ai-message">
                      <p>{item.AI || item.content}</p>
                    </div>
                  )}

                </div>
              ))}

              {loading && (
                <div className="ai-message">
                  <p>AI is thinking...</p>
                </div>
              )}

              <div ref={chatEndRef} />

            </div>
          )}
        </div>


          {/* Chat Input */}

          <div className="chat-input-container">


            {/* File Preview */}

            {file && (

              <div className="file-preview">

                📄 {file.name}

                <button
                  type="button"
                  onClick={() => setFile(null)}
                >
                  ×
                </button>

              </div>

            )}


            {/* React Hook Form */}

            <form onSubmit={handleSubmit(backend)}>

              <textarea
                {...register("user", {
                  required: "Please enter a message"
                })}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about your documents..."
                rows="2"
              />


              {errors.user && (
                <small>{errors.user.message}</small>
              )}


              <div className="input-toolbar">


                {/* File Upload */}

                <label className="upload-button">

                  <input
                    type="file"
                    accept=".pdf,.txt,.md"
                    ref={fileref}
                    onChange={(e)=>{
                      uploadFile(e),
                      setflag(true)
                    }}
                    hidden
                  />

                  <span
                    onClick={() => fileref.current.click()}
                  >
                    ＋ Attach document
                  </span>

                </label>


                <div className="input-actions">

                  <span className="input-hint">
                    Enter to send
                  </span>

                  <button
                    type="submit"
                    className="send-button"
                    disabled={!query?.trim() || loading}
                  >

                    {loading ? "..." : "↑"}

                  </button>

                </div>

              </div>

            </form>

          </div>


          <p className="disclaimer">
            AI can make mistakes. Verify important information with your sources.
          </p>


        </section>

      </main>

    </div>

  );

}
