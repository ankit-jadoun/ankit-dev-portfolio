export default function HeroTechScene() {
  return (
    <div
      className="tech-scene"
      role="img"
      aria-label="Layered 3D developer workspace with a code editor and React, Next.js, Node.js, MongoDB, and TypeScript elements"
    >
      <div className="scene-orbit scene-orbit-back" aria-hidden="true" />
      <div className="scene-orbit scene-orbit-front" aria-hidden="true" />
      <div className="scene-ground" aria-hidden="true" />

      <div className="tech-chip chip-next" aria-hidden="true"><span className="chip-mark chip-mark-next">N</span><span>Next.js</span></div>
      <div className="tech-chip chip-typescript" aria-hidden="true"><span className="chip-mark chip-mark-ts">TS</span><span>TypeScript</span></div>
      <div className="tech-chip chip-react" aria-hidden="true"><span className="chip-mark chip-mark-react">◉</span><span>React</span></div>
      <div className="tech-chip chip-node" aria-hidden="true"><span className="chip-mark chip-mark-node">JS</span><span>Node.js</span></div>
      <div className="tech-chip chip-mongo" aria-hidden="true"><span className="chip-mark chip-mark-mongo">◖</span><span>MongoDB</span></div>

      <div className="tech-symbol symbol-code" aria-hidden="true">&lt;/&gt;</div>
      <div className="tech-symbol symbol-braces" aria-hidden="true">&#123; &#125;</div>
      <div className="terminal-float" aria-hidden="true"><span>$</span><i>_</i></div>

      <div className="editor-shell" aria-hidden="true">
        <div className="editor-topbar">
          <span className="editor-window-dots"><i /><i /><i /></span>
          <span className="editor-file">developer.tsx</span>
          <span className="editor-live"><i /> LIVE</span>
        </div>
        <div className="editor-body">
          <div className="editor-gutter"><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span><span>07</span></div>
          <div className="editor-code">
            <div><span className="syntax-purple">const</span> <span className="syntax-blue">stack</span> = &#123;</div>
            <div className="code-indent"><span className="syntax-green">ui</span>: <span className="syntax-warm">"React + Next.js"</span>,</div>
            <div className="code-indent"><span className="syntax-green">api</span>: <span className="syntax-warm">"Node.js"</span>,</div>
            <div className="code-indent"><span className="syntax-green">data</span>: <span className="syntax-warm">"MongoDB"</span>,</div>
            <div>&#125;;</div>
            <div className="editor-comment">// built with care</div>
            <div><span className="syntax-purple">export default</span> stack;</div>
          </div>
        </div>
        <div className="editor-footer"><span>main <b>✳</b></span><span><i /> TypeScript</span><span>UTF-8</span></div>
      </div>

      <div className="terminal-strip" aria-hidden="true">
        <span className="terminal-prompt">›</span>
        <span>npm run build</span>
        <span className="terminal-success"><i /> ready</span>
      </div>
    </div>
  );
}
