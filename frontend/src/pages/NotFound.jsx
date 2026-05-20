import { useState, useEffect, useRef, useCallback } from "react";
import { Helmet } from "react-helmet-async";

const W = 1280, H = 720;
const BULLET_SPEED = 12;
const PLAYER_SPEED = 4;
const FIRE_COOLDOWN = 100;

const GLYPHS = {
    '4': [
        [1, 0, 0, 1, 0],
        [1, 0, 0, 1, 0],
        [1, 1, 1, 1, 1],
        [0, 0, 0, 1, 0],
        [0, 0, 0, 1, 0],
    ],
    '0': [
        [1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1],
    ],
};

function build404Pixels() {
    const PX = 14; // pixel block size
    const GAP = 4;
    const letters = ['4', '0', '4'];
    const letterW = 5 * PX + 4 * GAP;
    const totalW = letters.length * letterW + (letters.length - 1) * 20;
    const totalH = 5 * PX + 4 * GAP;
    const startX = (W - totalW) / 2;
    const startY = H / 2 - totalH / 2 - 60;
    const pixels = [];
    let id = 0;

    const colors404 = [
        (r, c) => `hsl(${10 + r * 8}, 90%, ${55 + c * 3}%)`,
        (r, c) => `hsl(${28 + r * 5}, 95%, ${55 + c * 2}%)`,
        (r, c) => `hsl(${42 + r * 4}, 95%, ${58 + c * 2}%)`,
    ];

    for (let li = 0; li < letters.length; li++) {
        const glyph = GLYPHS[letters[li]];
        const ox = startX + li * (letterW + 20);
        for (let row = 0; row < glyph.length; row++) {
            for (let col = 0; col < glyph[row].length; col++) {
                if (glyph[row][col]) {
                    pixels.push({
                        id: id++,
                        x: ox + col * (PX + GAP),
                        y: startY + row * (PX + GAP),
                        w: PX, h: PX,
                        color: colors404[li](row, col),
                        alive: true,
                    });
                }
            }
        }
    }
    return pixels;
}

function buildStars() {
    return Array.from({ length: 180 }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.7 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
    }));
}

const NotFound404 = () => {
    const canvasRef = useRef(null);
    const stateRef = useRef(null);
    const animRef = useRef(null);
    const keysRef = useRef({});
    const [score, setScore] = useState(0);
    const [pixelsLeft, setPixelsLeft] = useState(0);
    const [victory, setVictory] = useState(false);

    useEffect(() => {
        const pixels = build404Pixels();
        setPixelsLeft(pixels.length);
        stateRef.current = {
            pixels,
            bullets: [],
            particles: [],
            stars: buildStars(),
            player: { x: W / 2, y: H - 120 },
            score: 0,
            lastFire: 0,
            victory: false,
            mouseX: W / 2,
            mouseY: H / 2,
            firing: false,
        };

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        const onMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            const sx = W / rect.width, sy = H / rect.height;
            stateRef.current.mouseX = (e.clientX - rect.left) * sx;
            stateRef.current.mouseY = (e.clientY - rect.top) * sy;
        };
        const onMouseDown = () => { stateRef.current.firing = true; };
        const onMouseUp = () => { stateRef.current.firing = false; };
        const onKeyDown = (e) => {
            keysRef.current[e.code] = true;
            if (e.code === "Space") { e.preventDefault(); stateRef.current.firing = true; }
        };
        const onKeyUp = (e) => {
            keysRef.current[e.code] = false;
            if (e.code === "Space") stateRef.current.firing = false;
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);

        let frameCount = 0;

        function loop(ts) {
            if (stateRef.current.victory) return;
            const s = stateRef.current;
            frameCount++;

            const k = keysRef.current;
            if (k["ArrowLeft"] || k["KeyA"]) s.player.x = Math.max(28, s.player.x - PLAYER_SPEED);
            if (k["ArrowRight"] || k["KeyD"]) s.player.x = Math.min(W - 28, s.player.x + PLAYER_SPEED);
            if (k["ArrowUp"] || k["KeyW"]) s.player.y = Math.max(H / 2, s.player.y - PLAYER_SPEED);
            if (k["ArrowDown"] || k["KeyS"]) s.player.y = Math.min(H - 40, s.player.y + PLAYER_SPEED);

            const dx = s.mouseX - s.player.x;
            const dy = s.mouseY - s.player.y;
            const angle = Math.atan2(dy, dx);

            if (s.firing && ts - s.lastFire > FIRE_COOLDOWN) {
                s.lastFire = ts;
                s.bullets.push({
                    x: s.player.x + Math.cos(angle) * 22,
                    y: s.player.y + Math.sin(angle) * 22,
                    vx: Math.cos(angle) * BULLET_SPEED,
                    vy: Math.sin(angle) * BULLET_SPEED,
                });
                for (let i = 0; i < 6; i++) {
                    const a = angle + (Math.random() - 0.5) * 0.8;
                    const sp = 2 + Math.random() * 4;
                    s.particles.push({ x: s.player.x, y: s.player.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.12, r: 2 + Math.random() * 3, color: "#A78BFA" });
                }
            }


            for (const b of s.bullets) { b.x += b.vx; b.y += b.vy; }
            s.bullets = s.bullets.filter(b => b.x > 0 && b.x < W && b.y > 0 && b.y < H);


            let changed = false;
            for (let bi = s.bullets.length - 1; bi >= 0; bi--) {
                const b = s.bullets[bi];
                for (const px of s.pixels) {
                    if (!px.alive) continue;
                    if (b.x > px.x && b.x < px.x + px.w && b.y > px.y && b.y < px.y + px.h) {
                        px.alive = false;
                        s.bullets.splice(bi, 1);
                        s.score += 10;
                        changed = true;
                        for (let i = 0; i < 14; i++) {
                            const a2 = Math.random() * Math.PI * 2;
                            const sp = 1.5 + Math.random() * 4;
                            s.particles.push({ x: px.x + px.w / 2, y: px.y + px.h / 2, vx: Math.cos(a2) * sp, vy: Math.sin(a2) * sp, life: 1, decay: 0.025 + Math.random() * 0.03, r: 2 + Math.random() * 5, color: px.color });
                        }
                        break;
                    }
                }
            }
            if (changed) {
                setScore(s.score);
                const alive = s.pixels.filter(p => p.alive).length;
                setPixelsLeft(alive);
                if (alive === 0) { s.victory = true; setVictory(true); return; }
            }


            for (const p of s.particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.life -= p.decay; }
            s.particles = s.particles.filter(p => p.life > 0);


            for (const st of s.stars) st.twinkle += 0.02;

            ctx.clearRect(0, 0, W, H);


            ctx.fillStyle = "#0b0d1a";
            ctx.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2 - 60;
            const grd = ctx.createRadialGradient(cx, cy, 10, cx, cy, 320);
            grd.addColorStop(0, "rgba(100,50,20,0.18)");
            grd.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = grd;
            ctx.fillRect(0, 0, W, H);


            for (const st of s.stars) {
                const a = st.alpha * (0.6 + 0.4 * Math.sin(st.twinkle));
                ctx.fillStyle = `rgba(255,255,255,${a})`;
                ctx.beginPath();
                ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                ctx.fill();
            }


            for (const px of s.pixels) {
                if (!px.alive) continue;
                ctx.save();
                ctx.shadowColor = px.color;
                ctx.shadowBlur = 10;
                ctx.fillStyle = px.color;
                ctx.fillRect(px.x, px.y, px.w, px.h);
                ctx.fillStyle = "rgba(255,255,255,0.2)";
                ctx.fillRect(px.x, px.y, px.w, 3);
                ctx.fillStyle = "rgba(0,0,0,0.25)";
                ctx.fillRect(px.x, px.y + px.h - 3, px.w, 3);
                ctx.restore();
            }

            for (const p of s.particles) {
                ctx.save();
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            for (const b of s.bullets) {
                ctx.save();
                ctx.shadowColor = "#C4B5FD";
                ctx.shadowBlur = 16;
                ctx.fillStyle = "#EDE9FE";
                ctx.beginPath();
                ctx.arc(b.x, b.y, 3.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = "rgba(167,139,250,0.5)";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(b.x, b.y);
                ctx.lineTo(b.x - b.vx * 5, b.y - b.vy * 5);
                ctx.stroke();
                ctx.restore();
            }

            ctx.save();
            ctx.strokeStyle = "rgba(167,139,250,0.15)";
            ctx.lineWidth = 1;
            ctx.setLineDash([6, 8]);
            ctx.beginPath();
            ctx.moveTo(s.player.x, s.player.y);
            ctx.lineTo(s.mouseX, s.mouseY);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            ctx.save();
            ctx.translate(s.player.x, s.player.y);
            ctx.rotate(angle + Math.PI / 2);
            ctx.shadowColor = "#7C3AED";
            ctx.shadowBlur = 24;
            ctx.fillStyle = "#4C1D95";
            ctx.beginPath();
            ctx.arc(0, 0, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#7C3AED";
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = "#6D28D9";
            ctx.beginPath();
            ctx.arc(0, 0, 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#8B5CF6";
            ctx.shadowBlur = 12;
            ctx.fillRect(-3, -22, 6, 16);
            ctx.fillStyle = "#A78BFA";
            ctx.fillRect(-2, -22, 4, 12);
            ctx.fillStyle = "#5B21B6";
            ctx.beginPath();
            ctx.moveTo(-18, 6); ctx.lineTo(-10, 0); ctx.lineTo(-10, 12); ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(18, 6); ctx.lineTo(10, 0); ctx.lineTo(10, 12); ctx.closePath(); ctx.fill();
            ctx.fillStyle = "#C4B5FD";
            ctx.beginPath();
            ctx.arc(0, -4, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            ctx.save();
            ctx.strokeStyle = "rgba(196,181,253,0.7)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(s.mouseX, s.mouseY, 10, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(s.mouseX - 16, s.mouseY); ctx.lineTo(s.mouseX - 6, s.mouseY);
            ctx.moveTo(s.mouseX + 6, s.mouseY); ctx.lineTo(s.mouseX + 16, s.mouseY);
            ctx.moveTo(s.mouseX, s.mouseY - 16); ctx.lineTo(s.mouseX, s.mouseY - 6);
            ctx.moveTo(s.mouseX, s.mouseY + 6); ctx.lineTo(s.mouseX, s.mouseY + 16);
            ctx.stroke();
            ctx.restore();

            animRef.current = requestAnimationFrame(loop);
        }

        animRef.current = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
        };
    }, []);

    const reset = () => {
        const pixels = build404Pixels();
        stateRef.current.pixels = pixels;
        stateRef.current.bullets = [];
        stateRef.current.particles = [];
        stateRef.current.score = 0;
        stateRef.current.victory = false;
        stateRef.current.player = { x: W / 2, y: H - 120 };
        setScore(0);
        setPixelsLeft(pixels.length);
        setVictory(false);
        animRef.current = requestAnimationFrame(function loop(ts) {
            const s = stateRef.current;
            const ctx = canvasRef.current.getContext("2d");
            ctx.clearRect(0, 0, W, H);
            loop(ts);
        });
        window.location.reload();
    };

    return (
        <div>
            <Helmet>
                <title>404</title>
                <meta name="description" content="404: Not Found" />
            </Helmet>


            <div style={{
                width: "100vw", height: "100vh",
                background: "#0b0d1a",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                overflow: "hidden",
                fontFamily: "'Courier New', monospace",
                cursor: "none",
            }}>
                <h2 className="sr-only">404: Not Found</h2>



                <div style={{ position: "relative", width: "100%", maxWidth: W }}>
                    <canvas
                        ref={canvasRef}
                        width={W}
                        height={H}
                        style={{ display: "block", width: "100%", background: "#0b0d1a" }}
                    />

                    <div style={{
                        position: "absolute",
                        top: "58%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        textAlign: "center",
                        pointerEvents: "none",
                    }}>
                        <div style={{ fontSize: 13, letterSpacing: 5, color: "#888", marginBottom: 4 }}>
                            PAGE NOT FOUND
                        </div>
                        <div style={{ fontSize: 11, letterSpacing: 4, color: "#7C3AED" }}>
                            DESTROY THE ERROR!
                        </div>
                    </div>


                    {victory && (
                        <div style={{
                            position: "absolute", inset: 0,
                            background: "rgba(11,13,26,0.92)",
                            display: "flex", flexDirection: "column",
                            alignItems: "center", justifyContent: "center",
                        }}>
                            <div style={{ fontSize: 13, letterSpacing: 6, color: "#7C3AED", marginBottom: 12 }}>MISSION COMPLETED</div>
                            <div style={{ fontSize: 52, fontWeight: "bold", color: "#FFD700", letterSpacing: 4, marginBottom: 4 }}>
                                <span style={{ color: "#A78BFA" }}>CONGRATULATIONS</span>
                            </div>
                            <div style={{ fontSize: 13, color: "#888", marginBottom: 4, letterSpacing: 2 }}>FINAL SCORE</div>
                            <div style={{ fontSize: 44, fontWeight: "bold", color: "#A78BFA", marginBottom: 32 }}>{score}</div>
                            <button onClick={reset} style={{
                                background: "rgba(76,29,149,0.4)",
                                border: "1px solid #7C3AED",
                                color: "#A78BFA",
                                padding: "10px 32px",
                                fontSize: 12, letterSpacing: 4,
                                cursor: "pointer", fontFamily: "inherit",
                            }}>PLAY AGAIN</button>
                        </div>
                    )}
                </div>


                <div style={{
                    position: "fixed", bottom: 16,
                    display: "flex", gap: 20,
                    fontSize: 11, color: "#555", letterSpacing: 1,
                }}>
                    <div style={{
                        position: "fixed", bottom: 26, left: 16, zIndex: 10,
                        lineHeight: 1.6,
                    }}>
                        <div style={{ fontSize: 13, fontWeight: "bold", color: "#FFD700", letterSpacing: 2 }}>
                            SCORE: {score}
                        </div>
                        <div style={{ fontSize: 12, color: "#A78BFA", letterSpacing: 2 }}>
                            PIXELS LEFT: {pixelsLeft}
                        </div>
                    </div>


                    <a href="/" style={{
                        position: "fixed", bottom: 26, right: 16, zIndex: 10,
                        border: "1px solid #7C3AED", color: "#A78BFA",
                        padding: "6px 18px", fontSize: 12, letterSpacing: 2,
                        textDecoration: "none", fontFamily: "inherit",
                        background: "rgba(76,29,149,0.3)",
                    }}>HOME</a>

                    {[["WASD / ↑↓←→", "Move"], ["SPACE", "Shoot"], ["Destroy the error!", ""]].map(([k, v], i) => (
                        <span key={i} style={{ color: i === 2 ? "#7C3AED" : undefined }}>
                            {v && <span style={{ color: "#888", marginRight: 6 }}>{k}</span>}
                            {v || k}
                        </span>
                    ))}
                </div>

                <style>{`.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}`}</style>
            </div>
        </div>
    );
};

export default NotFound404;