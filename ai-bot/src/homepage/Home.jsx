
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✦</span>
          Deep<span>Search</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => navigate("/regi")}
          >
            Get Started <span>↗</span>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="announcement">
            <span>✦</span> YOUR KNOWLEDGE, SUPERCHARGED WITH AI
          </div>

          <h1>
            Your Documents.
            <br />
            Your Knowledge.
            <br />
            <span>One Intelligent AI.</span>
          </h1>

          <p>
            Stop searching through endless documents.
            Upload your PDFs, ask questions in natural language,
            and get accurate answers powered by Retrieval-Augmented Generation.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/regi")}
            >
              Start Chatting <span>→</span>
            </button>

            <a href="#how-it-works" className="secondary-btn">
              Explore How It Works <span>↓</span>
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span>AI</span>
              <span>R</span>
              <span>+</span>
            </div>
            <div>
              <strong>Intelligence meets your documents</strong>
              <small>Upload. Understand. Discover.</small>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-visual">
          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>

          <div className="floating-card pdf-card">
            <div className="pdf-icon">PDF</div>
            <div>
              <strong>Research_Paper.pdf</strong>
              <small>Document uploaded</small>
            </div>
            <span className="check">✓</span>
          </div>

          <div className="ai-card">
            <div className="ai-card-header">
              <div className="ai-symbol">✦</div>
              <div>
                <strong>Deep Search</strong>
                <small>Knowledge Assistant</small>
              </div>
              <span className="online">● Online</span>
            </div>

            <div className="chat-question">
              What are the key findings in this research paper?
            </div>

            <div className="ai-response">
              <div className="response-icon">✦</div>
              <div>
                <strong>Here's what I found</strong>
                <p>
                  Based on your uploaded document, the research
                  highlights three major findings...
                </p>
                <div className="source-tag">📄 Source: Research_Paper.pdf</div>
              </div>
            </div>

            <div className="mock-input">
              <span>Ask your documents anything...</span>
              <span className="mock-send">↑</span>
            </div>
          </div>

          <div className="floating-card vector-card">
            <span>◈</span>
            <div>
              <strong>Semantic Search</strong>
              <small>Context successfully retrieved</small>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div>
          <strong>01</strong>
          <span>Upload your documents</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Retrieve relevant context</span>
        </div>
        <div>
          <strong>03</strong>
          <span>Get intelligent answers</span>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span>POWERFUL CAPABILITIES</span>
          <h2>Everything you need to understand your data.</h2>
          <p>
            Turn static documents into an interactive knowledge base.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Document Intelligence</h3>
            <p>
              Upload PDFs and text documents and transform them
              into searchable knowledge.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Semantic Search</h3>
            <p>
              Find relevant information based on meaning and
              context, not just matching keywords.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>AI-Powered Answers</h3>
            <p>
              Get natural-language responses grounded in
              the information retrieved from your documents.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📎</div>
            <h3>Source References</h3>
            <p>
              Trace answers back to the documents used to
              generate them.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Retrieval</h3>
            <p>
              Retrieve relevant chunks from your knowledge base
              efficiently using vector search.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Natural Conversations</h3>
            <p>
              Ask follow-up questions and explore your documents
              through an intuitive chat experience.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>From documents to intelligent answers.</h2>
          <p>Three simple steps to unlock your knowledge.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon">📄</div>
            <h3>Upload Documents</h3>
            <p>Upload your PDFs and build your personal knowledge base.</p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon">🧠</div>
            <h3>AI Retrieves Context</h3>
            <p>Embeddings and vector search identify relevant document chunks.</p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon">✨</div>
            <h3>Get Your Answer</h3>
            <p>An LLM uses the retrieved context to generate an informative answer.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="about">
        <div className="cta-content">
          <span>YOUR KNOWLEDGE STARTS HERE</span>
          <h2>Ready to make your documents intelligent?</h2>
          <p>
            Start exploring your documents with the power of AI.
          </p>
          <button
            className="primary-btn"
            onClick={() => navigate("/regi")}
          >
            Get Started for Free →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="logo">
          <span className="logo-icon">✦</span>
          Deep<span>Search</span>
        </div>
        <p>© 2026 Deep Search. Built for smarter knowledge discovery.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}
