import Footer from '../components/home/footer';
import { Helmet } from 'react-helmet-async';
import './blog.css';

const ARTICLES = [
  {
    id: 1,
    title: 'Upgrade Your CV',
    slug: 'upgrade-your-cv',
    about:
      `Your CV is often the first impression you make on an employer, so it should be clear, relevant, and easy to read. A strong CV does more than list your experience — it highlights your value, shows your achievements, and helps you stand out from other candidates. Start by tailoring your CV to each job. Use keywords from the job description and focus on the skills and experience that matter most for the role. Recruiters usually scan CVs quickly, so keep the format simple and professional, with clean headings and consistent spacing. Make sure your achievements are specific. Instead of saying you “managed projects,” say you “managed 5 projects and delivered them 10% ahead of schedule.” Numbers and results make your CV more convincing and memorable. Finally, keep your CV updated. Add new skills, certifications, and recent experience regularly so you are ready when opportunities appear. A polished, up-to-date CV can make the difference between being overlooked and getting an interview.`,
    date: '2026-05-07',
    author: '404Job',
    readTime: '2 min',
  },
  {
    id: 2,
    title: 'Write the Right Letter',
    slug: 'write-the-right-letter',
    about:
      `A well-written letter can make a strong impression, whether you are applying for a job, making a request, or reaching out professionally. It should be clear, polite, and focused on your purpose from the very start. Begin with the right tone. Formal letters should sound respectful and professional, while more personal letters can be warmer and simpler. Choose your words carefully and avoid unnecessary details so your message stays easy to follow. Structure also matters. Start with a clear introduction, explain your main point in the body, and finish with a short conclusion or call to action. A neat layout, correct grammar, and proper spelling show attention to detail and make your letter more effective. Before sending it, always read it again. A quick review can help you catch mistakes and improve clarity. Writing the right letter is about saying the right thing in the right way, at the right time.`,
    date: '2026-05-07',
    author: '404Job',
    readTime: '2 min',
  },
  {
    id: 3,
    title: 'Show Your Skills',
    slug: 'show-your-skills',
    about:
      `Your skills are one of the most important parts of your professional profile, so they should be shown clearly and confidently. Whether you are writing a CV, preparing for an interview, or building an online profile, the goal is to prove what you can do.Focus on the skills that are most relevant to the opportunity. Technical skills, communication, teamwork, and problem-solving are all valuable, but they become more powerful when supported by real examples. Show how you used these skills to achieve results, solve problems, or help a team succeed.Do not just list skills without context. Employers want to see evidence, so include projects, tasks, or achievements that demonstrate your abilities. This makes your profile more believable and more impressive.Keep your presentation simple and clear. A strong skills section can help you stand out, build trust, and show that you are ready to contribute from day one.`,
    date: '2026-05-07',
    author: '404Job',
    readTime: '2 min',
  },
  {
    id: 4,
    title: 'Salary: Still a Taboo?',
    slug: 'salary-still-a-taboo',
    about:
      `Salary is still a sensitive topic in many workplaces, even though attitudes are slowly changing. For some people, discussing pay feels uncomfortable or inappropriate, while for others it is seen as an important part of fairness and transparency. One reason salary remains taboo is that many employees fear awkwardness, comparison, or conflict. People may worry about being judged by colleagues or revealing too much about their personal situation. As a result, salary is often discussed only during hiring or promotion talks. However, open conversations about pay can also have benefits. They can help employees understand their value, support equal pay, and encourage more informed career decisions. In some companies, transparency around salary has even improved trust and reduced confusion. While the topic may still feel delicate, it is becoming less taboo in modern workplaces. With the right timing and respect, salary can be discussed professionally and constructively.`,
    date: '2026-05-07',
    author: '404Job',
    readTime: '2 min',
  },
  {
    id: 5,
    title: 'Upscale Your Network',
    slug: 'upscale-your-network',
    about:
      `Salary is still a sensitive topic in many workplaces, even though attitudes are slowly changing. For some people, discussing pay feels uncomfortable or inappropriate, while for others it is seen as an important part of fairness and transparency. One reason salary remains taboo is that many employees fear awkwardness, comparison, or conflict. People may worry about being judged by colleagues or revealing too much about their personal situation. As a result, salary is often discussed only during hiring or promotion talks. However, open conversations about pay can also have benefits. They can help employees understand their value, support equal pay, and encourage more informed career decisions. In some companies, transparency around salary has even improved trust and reduced confusion. While the topic may still feel delicate, it is becoming less taboo in modern workplaces. With the right timing and respect, salary can be discussed professionally and constructively.`,
    date: '2026-05-07',
    author: '404Job',
    readTime: '2 min',
  },
  {
    id: 6,
    title: 'AI Will Replace You?',
    slug: 'ai-will-replace-you',
    about:
      `Your network can open doors to new opportunities, ideas, and connections, so it is worth building it with care. A strong network is not just about collecting contacts — it is about creating genuine, lasting relationships. Start by staying active in the places where professional connections happen, such as events, online communities, and workplace conversations. Be curious, listen well, and show real interest in other people’s goals and experiences. Small, consistent interactions often lead to the strongest connections. It is also important to give before you ask. Share useful information, offer support, and stay in touch even when you do not need anything. People remember those who are helpful and authentic. A well-developed network can grow your confidence, expand your opportunities, and support your career over time. The best way to upscale your network is to make it meaningful.`,
    date: '2026-05-07',
    author: '404Job',
    readTime: '2 min',
  },
];

const Blog = () => {
  return (

    <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100vw', margin: '0 auto', background: 'var(--bg)', color: 'var(--text)', fontFamily: "'Syne', sans-serif", overflowX: 'hidden', alignItems: 'center' }}>
      <Helmet>
        <title>Blog</title>
        <meta name="description" content="Career advice, tech insights, and job search tips." />
      </Helmet>
      <div className="blog-page">


        <main className="blog-container">
          <header className="blog-header">
            <h1 className="blog-title">Blog</h1>
            <p className="blog-subtitle">
              Tips, stories, and insights to boost your career.
            </p>
          </header>

          <div className="blog-grid">
            {ARTICLES.map((article) => (
              <article key={article.id} className="blog-card">
                <div className="blog-card-meta">
                  <span className="blog-card-date">{article.date}</span>
                </div>
                <h2 className="blog-card-title">{article.title}</h2>
                <p className="blog-card-about">{article.about}</p>
                <div className="blog-card-footer">
                  <span className="blog-card-author">{article.author}</span>
                  <span className="blog-card-readtime">{article.readTime}</span>
                </div>
              </article>
            ))}
          </div>

        </main>


        {/* FOOTER */}
        < Footer />

        <style>{`
            @keyframes rotateGlow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(0deg); }
            }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(255,140,0,0.22); }
        html { scroll-behavior: smooth; }
        
      `}</style>


      </div>
    </div>
  );
};

export default Blog;