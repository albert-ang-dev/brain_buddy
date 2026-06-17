<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const mobileMenuOpen = ref(false)
const faqOpen = ref(null)
const activeModal = ref(null) // 'login' | 'signup' | null
const showLoginPassword = ref(false)
const showSignupPassword = ref(false)
const showConfirmPassword = ref(false)

function openModal(type) {
  activeModal.value = type
  document.body.style.overflow = 'hidden'
}
function closeModal() {
  activeModal.value = null
  document.body.style.overflow = ''
}
function switchModal(type) {
  activeModal.value = type
}
function goToHome() {
  closeModal()
  router.push('/home')
}

function toggleFaq(index) {
  faqOpen.value = faqOpen.value === index ? null : index
}

const faqs = [
  {
    q: 'What subjects does Brain Buddy cover?',
    a: 'Brain Buddy covers all major subjects including Math, Science, History, Literature, Programming, and more. Our AI is trained to help with virtually any academic topic.'
  },
  {
    q: 'How does the AI generate answers?',
    a: 'Brain Buddy uses Google\'s Gemini API to understand your question in context and provide clear, step-by-step explanations tailored to your level.'
  },
  {
    q: 'Is Brain Buddy free to use?',
    a: 'We offer a free tier with 20 questions per day. Pro and Team plans unlock unlimited questions, history, and priority responses.'
  },
  {
    q: 'Can I use Brain Buddy on my phone?',
    a: 'Absolutely! Brain Buddy is fully responsive and works seamlessly on any device — desktop, tablet, or mobile.'
  }
]

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/ month',
    desc: 'Perfect for casual learners',
    features: ['20 questions per day', 'Core subject support', 'Basic explanations', 'Chat history (7 days)'],
    cta: 'Get Started',
    highlight: false
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/ month',
    desc: 'For serious students',
    features: ['Unlimited questions', 'All subjects + coding', 'Step-by-step explanations', 'Chat history (unlimited)', 'Priority AI responses'],
    cta: 'Start Free Trial',
    highlight: true
  },
  {
    name: 'Team',
    price: '$29',
    period: '/ month',
    desc: 'For classrooms & groups',
    features: ['Everything in Pro', 'Up to 10 students', 'Teacher dashboard', 'Progress tracking', 'Custom study plans'],
    cta: 'Contact Us',
    highlight: false
  }
]
</script>

<template>
  <div style="font-family: 'Inter', sans-serif;">

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg sticky-top py-3" style="background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); border-bottom: 1px solid #e9ecef;">
      <div class="container">
        <a class="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2" href="#">
          <span class="d-flex align-items-center justify-content-center rounded-3"
                style="width:38px;height:38px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
            <i class="bi bi-lightbulb-fill text-white" style="font-size:1.1rem;"></i>
          </span>
          <span style="color:#1e1b4b;">Brain<span style="color:#6366f1;">Buddy</span></span>
        </a>

        <button class="navbar-toggler border-0" type="button"
                @click="mobileMenuOpen = !mobileMenuOpen"
                aria-label="Toggle navigation">
          <i :class="mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'" style="font-size:1.4rem;color:#6366f1;"></i>
        </button>

        <div :class="['collapse navbar-collapse', { show: mobileMenuOpen }]">
          <ul class="navbar-nav mx-auto gap-1">
            <li class="nav-item"><a class="nav-link fw-medium px-3" href="#features">Features</a></li>
            <li class="nav-item"><a class="nav-link fw-medium px-3" href="#how-it-works">How It Works</a></li>
            <li class="nav-item"><a class="nav-link fw-medium px-3" href="#pricing">Pricing</a></li>
            <li class="nav-item"><a class="nav-link fw-medium px-3" href="#faq">FAQ</a></li>
          </ul>
          <div class="d-flex gap-2 mt-3 mt-lg-0">
            <button @click="openModal('login')" class="btn btn-outline-secondary btn-sm px-4 fw-medium">Log In</button>
            <button @click="openModal('signup')" class="btn btn-sm px-4 fw-medium text-white"
               style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;">Sign Up Free</button>
          </div>
        </div>
      </div>
    </nav>

    <!-- HERO -->
    <section class="py-5" style="background:linear-gradient(160deg,#f5f3ff 0%,#ede9fe 40%,#e0f2fe 100%);min-height:92vh;display:flex;align-items:center;">
      <div class="container py-5">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <span class="badge rounded-pill px-3 py-2 mb-4 fw-medium"
                  style="background:#ede9fe;color:#6366f1;font-size:.8rem;letter-spacing:.5px;">
              <i class="bi bi-stars me-1"></i> Powered by Gemini AI
            </span>
            <h1 class="display-4 fw-bold lh-sm mb-4" style="color:#1e1b4b;">
              Your Personal<br>
              <span style="background:linear-gradient(135deg,#6366f1,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
                AI Tutor
              </span><br>
              Available 24/7
            </h1>
            <p class="lead mb-5" style="color:#64748b;max-width:480px;">
              Stuck on a question? Brain Buddy gives you instant, clear, step-by-step explanations across every subject — so you learn, not just copy.
            </p>
            <div class="d-flex flex-wrap gap-3">
              <button @click="openModal('signup')" class="btn btn-lg px-5 py-3 fw-semibold text-white shadow"
                 style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;border-radius:12px;">
                Start Learning Free <i class="bi bi-arrow-right ms-1"></i>
              </button>
              <a href="#how-it-works" class="btn btn-lg btn-light px-5 py-3 fw-semibold"
                 style="border-radius:12px;border:1.5px solid #e2e8f0;">
                <i class="bi bi-play-circle me-2 text-indigo"></i>See How It Works
              </a>
            </div>
            <div class="d-flex align-items-center gap-4 mt-5">
              <div class="d-flex">
                <img src="https://i.pravatar.cc/32?img=1" class="rounded-circle border border-2 border-white" style="width:32px;height:32px;margin-right:-8px;">
                <img src="https://i.pravatar.cc/32?img=2" class="rounded-circle border border-2 border-white" style="width:32px;height:32px;margin-right:-8px;">
                <img src="https://i.pravatar.cc/32?img=3" class="rounded-circle border border-2 border-white" style="width:32px;height:32px;margin-right:-8px;">
                <img src="https://i.pravatar.cc/32?img=4" class="rounded-circle border border-2 border-white" style="width:32px;height:32px;">
              </div>
              <p class="mb-0 small" style="color:#64748b;">
                <span class="fw-bold" style="color:#1e1b4b;">10,000+</span> students already learning
              </p>
            </div>
          </div>

          <!-- Chat Preview Card -->
          <div class="col-lg-6">
            <div class="card border-0 shadow-lg mx-auto" style="border-radius:20px;max-width:460px;overflow:hidden;">
              <div class="card-header d-flex align-items-center gap-2 py-3 px-4"
                   style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;">
                <span class="rounded-circle bg-white d-flex align-items-center justify-content-center" style="width:32px;height:32px;">
                  <i class="bi bi-lightbulb-fill" style="color:#6366f1;font-size:.9rem;"></i>
                </span>
                <span class="text-white fw-semibold">Brain Buddy</span>
                <span class="badge bg-white ms-auto" style="color:#6366f1;font-size:.7rem;">Online</span>
              </div>
              <div class="card-body p-4" style="background:#f8fafc;min-height:320px;">
                <!-- User message -->
                <div class="d-flex justify-content-end mb-3">
                  <div class="px-3 py-2 rounded-4 text-white small fw-medium"
                       style="background:linear-gradient(135deg,#6366f1,#8b5cf6);max-width:75%;">
                    Can you explain Newton's Second Law of Motion?
                  </div>
                </div>
                <!-- AI message -->
                <div class="d-flex gap-2 mb-3">
                  <span class="rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center"
                        style="width:28px;height:28px;background:#ede9fe;">
                    <i class="bi bi-lightbulb-fill" style="color:#6366f1;font-size:.7rem;"></i>
                  </span>
                  <div class="px-3 py-2 rounded-4 bg-white shadow-sm small" style="max-width:80%;border:1px solid #e2e8f0;">
                    <strong>Newton's 2nd Law</strong> states:<br>
                    <span class="badge mt-1 mb-2 px-2" style="background:#ede9fe;color:#6366f1;font-size:.8rem;font-family:monospace;">F = m × a</span><br>
                    Force equals mass times acceleration. The heavier an object or the faster you want it to accelerate, the more force you need! 💡
                  </div>
                </div>
                <!-- Typing indicator -->
                <div class="d-flex gap-2 align-items-center">
                  <span class="rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center"
                        style="width:28px;height:28px;background:#ede9fe;">
                    <i class="bi bi-lightbulb-fill" style="color:#6366f1;font-size:.7rem;"></i>
                  </span>
                  <div class="px-3 py-2 rounded-4 bg-white shadow-sm" style="border:1px solid #e2e8f0;">
                    <span class="d-flex gap-1 align-items-center">
                      <span class="typing-dot"></span>
                      <span class="typing-dot"></span>
                      <span class="typing-dot"></span>
                    </span>
                  </div>
                </div>
              </div>
              <div class="card-footer bg-white border-top p-3">
                <div class="input-group rounded-pill overflow-hidden border" style="border-color:#e2e8f0 !important;">
                  <input type="text" class="form-control border-0 ps-4 py-2 small" placeholder="Ask any question…" style="box-shadow:none;">
                  <button class="btn border-0 px-3" style="background:linear-gradient(135deg,#6366f1,#8b5cf6);">
                    <i class="bi bi-send-fill text-white"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS STRIP -->
    <section class="py-4 border-top border-bottom" style="background:#fff;">
      <div class="container">
        <div class="row text-center g-4">
          <div class="col-6 col-md-3">
            <h3 class="fw-bold mb-0" style="color:#6366f1;">10K+</h3>
            <p class="small mb-0 text-muted">Active Students</p>
          </div>
          <div class="col-6 col-md-3">
            <h3 class="fw-bold mb-0" style="color:#6366f1;">50+</h3>
            <p class="small mb-0 text-muted">Subjects Covered</p>
          </div>
          <div class="col-6 col-md-3">
            <h3 class="fw-bold mb-0" style="color:#6366f1;">1M+</h3>
            <p class="small mb-0 text-muted">Questions Answered</p>
          </div>
          <div class="col-6 col-md-3">
            <h3 class="fw-bold mb-0" style="color:#6366f1;">98%</h3>
            <p class="small mb-0 text-muted">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section id="features" class="py-6" style="background:#fafafa;padding-top:80px;padding-bottom:80px;">
      <div class="container">
        <div class="text-center mb-5">
          <span class="badge rounded-pill px-3 py-2 mb-3" style="background:#ede9fe;color:#6366f1;">Features</span>
          <h2 class="fw-bold display-6" style="color:#1e1b4b;">Everything You Need to Succeed</h2>
          <p class="text-muted mx-auto" style="max-width:520px;">Brain Buddy combines AI intelligence with smart study tools to help you truly understand any topic.</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4" v-for="feature in [
            { icon: 'bi-chat-dots-fill', title: 'Instant AI Answers', desc: 'Ask any question and get a detailed, easy-to-understand answer in seconds powered by Gemini AI.', color: '#6366f1' },
            { icon: 'bi-list-ol', title: 'Step-by-Step Explanations', desc: 'Not just the answer — Brain Buddy walks you through the reasoning so you actually learn the concept.', color: '#8b5cf6' },
            { icon: 'bi-book-fill', title: 'All Subjects', desc: 'Math, Science, History, Literature, Programming, Languages — we have got you covered across every subject.', color: '#06b6d4' },
            { icon: 'bi-clock-history', title: 'Chat History', desc: 'Review past questions and answers anytime. Your learning journey is saved and searchable.', color: '#f59e0b' },
            { icon: 'bi-phone-fill', title: 'Mobile Friendly', desc: 'Study on any device. Brain Buddy is fully responsive so you can learn on the go.', color: '#10b981' },
            { icon: 'bi-shield-check-fill', title: 'Safe & Private', desc: 'Your conversations are private and secure. We never share your data with third parties.', color: '#ef4444' }
          ]" :key="feature.title">
            <div class="card border-0 h-100 p-4 shadow-sm" style="border-radius:16px;transition:transform .2s,box-shadow .2s;"
                 @mouseenter="$event.currentTarget.style.transform='translateY(-4px)';$event.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,.1)'"
                 @mouseleave="$event.currentTarget.style.transform='';$event.currentTarget.style.boxShadow=''">
              <div class="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                   :style="`width:48px;height:48px;background:${feature.color}20;`">
                <i :class="`bi ${feature.icon}`" :style="`color:${feature.color};font-size:1.3rem;`"></i>
              </div>
              <h5 class="fw-bold mb-2" style="color:#1e1b4b;">{{ feature.title }}</h5>
              <p class="text-muted small mb-0">{{ feature.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section id="how-it-works" style="padding-top:80px;padding-bottom:80px;background:#fff;">
      <div class="container">
        <div class="text-center mb-5">
          <span class="badge rounded-pill px-3 py-2 mb-3" style="background:#ede9fe;color:#6366f1;">How It Works</span>
          <h2 class="fw-bold display-6" style="color:#1e1b4b;">Get Answers in 3 Simple Steps</h2>
          <p class="text-muted mx-auto" style="max-width:480px;">Brain Buddy makes it incredibly easy to go from confused to confident.</p>
        </div>
        <div class="row g-4 align-items-center">
          <div class="col-lg-6 order-lg-2">
            <div class="row g-3">
              <div class="col-12" v-for="(step, i) in [
                { num: '01', title: 'Type Your Question', desc: 'Enter any question you are stuck on — in plain English, just like asking a friend.' },
                { num: '02', title: 'AI Processes & Explains', desc: 'Gemini AI analyzes your question and generates a clear, detailed, step-by-step explanation.' },
                { num: '03', title: 'Learn & Move Forward', desc: 'Understand the concept deeply, ask follow-up questions, and keep the momentum going.' }
              ]" :key="i">
                <div class="d-flex gap-4 p-4 rounded-4 border" style="border-color:#e2e8f0 !important;">
                  <div class="flex-shrink-0 fw-bold fs-5 rounded-3 d-flex align-items-center justify-content-center"
                       style="width:48px;height:48px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-size:.95rem !important;">
                    {{ step.num }}
                  </div>
                  <div>
                    <h6 class="fw-bold mb-1" style="color:#1e1b4b;">{{ step.title }}</h6>
                    <p class="text-muted small mb-0">{{ step.desc }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6 order-lg-1 text-center">
            <div class="rounded-4 p-5 d-inline-block" style="background:linear-gradient(135deg,#f5f3ff,#ede9fe);">
              <i class="bi bi-mortarboard-fill" style="font-size:8rem;color:#6366f1;opacity:.8;"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section style="padding-top:80px;padding-bottom:80px;background:#f5f3ff;">
      <div class="container">
        <div class="text-center mb-5">
          <span class="badge rounded-pill px-3 py-2 mb-3" style="background:#ede9fe;color:#6366f1;">Testimonials</span>
          <h2 class="fw-bold display-6" style="color:#1e1b4b;">Students Love Brain Buddy</h2>
        </div>
        <div class="row g-4">
          <div class="col-md-4" v-for="t in [
            { name: 'Aisha K.', role: 'High School Student', text: 'Brain Buddy helped me finally understand calculus. My grade went from a C to an A in just one month!', avatar: '5' },
            { name: 'Marcus T.', role: 'College Freshman', text: 'I was struggling with organic chemistry. Brain Buddy explains complex reactions in a way that actually makes sense.', avatar: '8' },
            { name: 'Priya S.', role: 'Middle Schooler', text: 'It feels like having a patient tutor available at midnight when I am doing homework. Absolutely love it!', avatar: '9' }
          ]" :key="t.name">
            <div class="card border-0 shadow-sm h-100 p-4" style="border-radius:16px;">
              <div class="d-flex gap-1 mb-3">
                <i class="bi bi-star-fill text-warning small" v-for="s in 5" :key="s"></i>
              </div>
              <p class="text-muted mb-4" style="font-size:.95rem;">"{{ t.text }}"</p>
              <div class="d-flex align-items-center gap-3 mt-auto">
                <img :src="`https://i.pravatar.cc/40?img=${t.avatar}`" class="rounded-circle" style="width:40px;height:40px;">
                <div>
                  <p class="fw-semibold mb-0 small" style="color:#1e1b4b;">{{ t.name }}</p>
                  <p class="text-muted mb-0" style="font-size:.78rem;">{{ t.role }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PRICING -->
    <section id="pricing" style="padding-top:80px;padding-bottom:80px;background:#fff;">
      <div class="container">
        <div class="text-center mb-5">
          <span class="badge rounded-pill px-3 py-2 mb-3" style="background:#ede9fe;color:#6366f1;">Pricing</span>
          <h2 class="fw-bold display-6" style="color:#1e1b4b;">Simple, Transparent Pricing</h2>
          <p class="text-muted">Start free. Upgrade when you need more.</p>
        </div>
        <div class="row g-4 justify-content-center">
          <div class="col-md-4" v-for="plan in plans" :key="plan.name">
            <div class="card h-100 border-0 p-4 shadow-sm position-relative"
                 :style="`border-radius:20px;${plan.highlight ? 'background:linear-gradient(160deg,#6366f1,#8b5cf6);color:#fff;transform:scale(1.03);box-shadow:0 20px 60px rgba(99,102,241,.3) !important;' : ''}`">
              <span v-if="plan.highlight" class="badge position-absolute top-0 start-50 translate-middle px-3 py-2"
                    style="background:#fbbf24;color:#1e1b4b;font-size:.75rem;border-radius:20px;">Most Popular</span>
              <div class="mb-4 pt-2">
                <h5 class="fw-bold" :style="plan.highlight ? 'color:#fff;' : 'color:#1e1b4b;'">{{ plan.name }}</h5>
                <p class="small mb-3" :class="plan.highlight ? 'text-white-50' : 'text-muted'">{{ plan.desc }}</p>
                <div class="d-flex align-items-end gap-1">
                  <span class="fw-bold" :style="`font-size:2.5rem;line-height:1;${plan.highlight ? 'color:#fff;' : 'color:#1e1b4b;'}`">{{ plan.price }}</span>
                  <span class="mb-1" :class="plan.highlight ? 'text-white-50' : 'text-muted'">{{ plan.period }}</span>
                </div>
              </div>
              <ul class="list-unstyled mb-4">
                <li class="d-flex align-items-center gap-2 mb-2 small" v-for="f in plan.features" :key="f">
                  <i class="bi bi-check-circle-fill" :style="plan.highlight ? 'color:#a5b4fc;' : 'color:#6366f1;'"></i>
                  <span :class="plan.highlight ? 'text-white' : 'text-muted'">{{ f }}</span>
                </li>
              </ul>
              <a href="#" class="btn fw-semibold mt-auto"
                 :class="plan.highlight ? 'btn-light' : 'btn-outline-secondary'"
                 :style="`border-radius:12px;${plan.highlight ? 'color:#6366f1;' : ''}`">
                {{ plan.cta }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" style="padding-top:80px;padding-bottom:80px;background:#fafafa;">
      <div class="container">
        <div class="text-center mb-5">
          <span class="badge rounded-pill px-3 py-2 mb-3" style="background:#ede9fe;color:#6366f1;">FAQ</span>
          <h2 class="fw-bold display-6" style="color:#1e1b4b;">Frequently Asked Questions</h2>
        </div>
        <div class="mx-auto" style="max-width:680px;">
          <div class="card border-0 shadow-sm" style="border-radius:16px;overflow:hidden;">
            <div v-for="(faq, i) in faqs" :key="i" class="border-bottom last-border-0">
              <button class="w-100 text-start d-flex justify-content-between align-items-center p-4 bg-white border-0 fw-semibold"
                      style="color:#1e1b4b;font-size:.95rem;cursor:pointer;"
                      @click="toggleFaq(i)">
                {{ faq.q }}
                <i :class="`bi ${faqOpen === i ? 'bi-dash-circle-fill' : 'bi-plus-circle-fill'}`"
                   style="color:#6366f1;font-size:1.1rem;flex-shrink:0;margin-left:1rem;"></i>
              </button>
              <div v-if="faqOpen === i" class="px-4 pb-4 bg-white">
                <p class="text-muted mb-0 small">{{ faq.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA BANNER -->
    <section style="padding-top:80px;padding-bottom:80px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
      <div class="container text-center text-white">
        <h2 class="fw-bold display-6 mb-3">Ready to Stop Guessing and Start Learning?</h2>
        <p class="mb-5 opacity-75 mx-auto" style="max-width:480px;">Join thousands of students who are already acing their classes with Brain Buddy.</p>
        <div class="d-flex justify-content-center gap-3 flex-wrap">
          <button @click="openModal('signup')" class="btn btn-light btn-lg px-5 fw-semibold" style="color:#6366f1;border-radius:12px;">
            Get Started for Free <i class="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="py-5" style="background:#1e1b4b;color:#94a3b8;">
      <div class="container">
        <div class="row g-4 mb-4">
          <div class="col-lg-4">
            <a class="d-flex align-items-center gap-2 text-decoration-none mb-3" href="#">
              <span class="d-flex align-items-center justify-content-center rounded-3"
                    style="width:34px;height:34px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
                <i class="bi bi-lightbulb-fill text-white" style="font-size:.9rem;"></i>
              </span>
              <span class="fw-bold text-white fs-5">Brain<span style="color:#818cf8;">Buddy</span></span>
            </a>
            <p class="small" style="max-width:260px;">Your AI-powered study companion available 24/7, helping you understand — not just memorize.</p>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="fw-semibold text-white mb-3">Product</h6>
            <ul class="list-unstyled small">
              <li class="mb-2"><a href="#features" class="text-decoration-none" style="color:#94a3b8;">Features</a></li>
              <li class="mb-2"><a href="#pricing" class="text-decoration-none" style="color:#94a3b8;">Pricing</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none" style="color:#94a3b8;">Changelog</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="fw-semibold text-white mb-3">Company</h6>
            <ul class="list-unstyled small">
              <li class="mb-2"><a href="#" class="text-decoration-none" style="color:#94a3b8;">About</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none" style="color:#94a3b8;">Blog</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none" style="color:#94a3b8;">Careers</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="fw-semibold text-white mb-3">Support</h6>
            <ul class="list-unstyled small">
              <li class="mb-2"><a href="#faq" class="text-decoration-none" style="color:#94a3b8;">FAQ</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none" style="color:#94a3b8;">Contact</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none" style="color:#94a3b8;">Privacy Policy</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="fw-semibold text-white mb-3">Follow Us</h6>
            <div class="d-flex gap-2">
              <a href="#" class="btn btn-sm" style="background:#312e81;color:#818cf8;border-radius:8px;"><i class="bi bi-twitter-x"></i></a>
              <a href="#" class="btn btn-sm" style="background:#312e81;color:#818cf8;border-radius:8px;"><i class="bi bi-instagram"></i></a>
              <a href="#" class="btn btn-sm" style="background:#312e81;color:#818cf8;border-radius:8px;"><i class="bi bi-tiktok"></i></a>
            </div>
          </div>
        </div>
        <div class="border-top pt-4 d-flex flex-wrap justify-content-between align-items-center gap-2" style="border-color:#312e81 !important;">
          <p class="small mb-0">© 2026 BrainBuddy. All rights reserved.</p>
          <p class="small mb-0">Made with <i class="bi bi-heart-fill text-danger"></i> for students everywhere.</p>
        </div>
      </div>
    </footer>

    <!-- MODAL BACKDROP -->
    <Transition name="fade">
      <div v-if="activeModal"
           class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
           style="z-index:1050;background:rgba(15,10,40,.55);backdrop-filter:blur(4px);"
           @click.self="closeModal">

        <!-- LOGIN MODAL -->
        <Transition name="slide-up" appear>
          <div v-if="activeModal === 'login'"
               class="card border-0 shadow-lg p-0 mx-3"
               style="width:100%;max-width:440px;border-radius:24px;overflow:hidden;">
            <!-- Header -->
            <div class="p-4 pb-3 text-center position-relative"
                 style="background:linear-gradient(135deg,#6366f1,#8b5cf6);">
              <button class="btn-close btn-close-white position-absolute top-0 end-0 m-3"
                      @click="closeModal" aria-label="Close"></button>
              <span class="d-inline-flex align-items-center justify-content-center rounded-3 mb-2"
                    style="width:48px;height:48px;background:rgba(255,255,255,.2);">
                <i class="bi bi-lightbulb-fill text-white fs-5"></i>
              </span>
              <h5 class="fw-bold text-white mb-0">Welcome Back!</h5>
              <p class="text-white-50 small mb-0">Log in to continue learning</p>
            </div>
            <!-- Body -->
            <div class="p-4">
              <!-- Google SSO -->
              <!-- <button class="btn btn-white w-100 d-flex align-items-center justify-content-center gap-2 mb-4 py-2 border fw-medium"
                      style="border-radius:12px;font-size:.9rem;border-color:#e2e8f0 !important;">
                <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.5 20-21 0-1.4-.1-2.7-.5-4z"/><path fill="#34A853" d="M6.3 14.7l7 5.1C15.2 16 19.2 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3c-7.6 0-14.2 4.6-17.7 11.7z"/><path fill="#FBBC05" d="M24 45c5.8 0 10.9-1.9 14.9-5.2l-6.9-5.7C29.9 35.9 27.1 37 24 37c-6.1 0-10.7-3.1-11.8-7.5l-7 5.4C8.1 40.7 15.4 45 24 45z"/><path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.6 2.6-2.1 4.8-4.3 6.3l6.9 5.7c4-3.7 6.6-9.3 6.6-16.5 0-1.4-.1-2.7-.5-4z"/></svg>
                Continue with Google
              </button> -->

              <div class="mb-3">
                <label class="form-label small fw-semibold" style="color:#374151;">Email Address</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0" style="border-radius:12px 0 0 12px;border-color:#e2e8f0;">
                    <i class="bi bi-envelope text-muted"></i>
                  </span>
                  <input type="email" class="form-control border-start-0 ps-0"
                         placeholder="you@email.com"
                         style="border-radius:0 12px 12px 0;border-color:#e2e8f0;box-shadow:none;">
                </div>
              </div>
              <div class="mb-3">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <label class="form-label small fw-semibold mb-0" style="color:#374151;">Password</label>
                  <a href="#" class="small text-decoration-none" style="color:#6366f1;">Forgot password?</a>
                </div>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0" style="border-radius:12px 0 0 12px;border-color:#e2e8f0;">
                    <i class="bi bi-lock text-muted"></i>
                  </span>
                  <input :type="showLoginPassword ? 'text' : 'password'"
                         class="form-control border-start-0 border-end-0 ps-0"
                         placeholder="••••••••"
                         style="border-color:#e2e8f0;box-shadow:none;">
                  <button class="input-group-text bg-light border-start-0" @click="showLoginPassword = !showLoginPassword"
                          style="border-radius:0 12px 12px 0;border-color:#e2e8f0;cursor:pointer;">
                    <i :class="`bi ${showLoginPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`"></i>
                  </button>
                </div>
              </div>
              <div class="form-check mb-4">
                <input class="form-check-input" type="checkbox" id="rememberMe" style="accent-color:#6366f1;">
                <label class="form-check-label small text-muted" for="rememberMe">Remember me for 30 days</label>
              </div>
              <button class="btn w-100 fw-semibold text-white py-2" @click="goToHome"
                      style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;border-radius:12px;font-size:.95rem;">
                Log In <i class="bi bi-arrow-right ms-1"></i>
              </button>
              <p class="text-center text-muted small mt-3 mb-0">
                Don't have an account?
                <button class="btn btn-link p-0 small fw-semibold text-decoration-none" style="color:#6366f1;"
                        @click="switchModal('signup')">Sign up free</button>
              </p>
            </div>
          </div>
        </Transition>

        <!-- SIGN UP MODAL -->
        <Transition name="slide-up" appear>
          <div v-if="activeModal === 'signup'"
               class="card border-0 shadow-lg p-0 mx-3"
               style="width:100%;max-width:440px;border-radius:24px;overflow:hidden;">
            <!-- Header -->
            <div class="p-4 pb-3 text-center position-relative"
                 style="background:linear-gradient(135deg,#6366f1,#8b5cf6);">
              <button class="btn-close btn-close-white position-absolute top-0 end-0 m-3"
                      @click="closeModal" aria-label="Close"></button>
              <span class="d-inline-flex align-items-center justify-content-center rounded-3 mb-2"
                    style="width:48px;height:48px;background:rgba(255,255,255,.2);">
                <i class="bi bi-mortarboard-fill text-white fs-5"></i>
              </span>
              <h5 class="fw-bold text-white mb-0">Create Your Account</h5>
              <p class="text-white-50 small mb-0">Start learning for free today</p>
            </div>
            <!-- Body -->
            <div class="p-4">
              <!-- Google SSO -->
              <button class="btn btn-white w-100 d-flex align-items-center justify-content-center gap-2 mb-4 py-2 border fw-medium"
                      style="border-radius:12px;font-size:.9rem;border-color:#e2e8f0 !important;">
                <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.5 20-21 0-1.4-.1-2.7-.5-4z"/><path fill="#34A853" d="M6.3 14.7l7 5.1C15.2 16 19.2 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3c-7.6 0-14.2 4.6-17.7 11.7z"/><path fill="#FBBC05" d="M24 45c5.8 0 10.9-1.9 14.9-5.2l-6.9-5.7C29.9 35.9 27.1 37 24 37c-6.1 0-10.7-3.1-11.8-7.5l-7 5.4C8.1 40.7 15.4 45 24 45z"/><path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.6 2.6-2.1 4.8-4.3 6.3l6.9 5.7c4-3.7 6.6-9.3 6.6-16.5 0-1.4-.1-2.7-.5-4z"/></svg>
                Continue with Google
              </button>
              <div class="d-flex align-items-center gap-2 mb-4">
                <hr class="flex-grow-1 m-0"><span class="text-muted small">or</span><hr class="flex-grow-1 m-0">
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold" style="color:#374151;">Full Name</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0" style="border-radius:12px 0 0 12px;border-color:#e2e8f0;">
                    <i class="bi bi-person text-muted"></i>
                  </span>
                  <input type="text" class="form-control border-start-0 ps-0"
                         placeholder="Jane Doe"
                         style="border-radius:0 12px 12px 0;border-color:#e2e8f0;box-shadow:none;">
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold" style="color:#374151;">Email Address</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0" style="border-radius:12px 0 0 12px;border-color:#e2e8f0;">
                    <i class="bi bi-envelope text-muted"></i>
                  </span>
                  <input type="email" class="form-control border-start-0 ps-0"
                         placeholder="you@email.com"
                         style="border-radius:0 12px 12px 0;border-color:#e2e8f0;box-shadow:none;">
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold" style="color:#374151;">Password</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0" style="border-radius:12px 0 0 12px;border-color:#e2e8f0;">
                    <i class="bi bi-lock text-muted"></i>
                  </span>
                  <input :type="showSignupPassword ? 'text' : 'password'"
                         class="form-control border-start-0 border-end-0 ps-0"
                         placeholder="Min. 8 characters"
                         style="border-color:#e2e8f0;box-shadow:none;">
                  <button class="input-group-text bg-light border-start-0" @click="showSignupPassword = !showSignupPassword"
                          style="border-radius:0 12px 12px 0;border-color:#e2e8f0;cursor:pointer;">
                    <i :class="`bi ${showSignupPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`"></i>
                  </button>
                </div>
              </div>
              <div class="mb-4">
                <label class="form-label small fw-semibold" style="color:#374151;">Confirm Password</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0" style="border-radius:12px 0 0 12px;border-color:#e2e8f0;">
                    <i class="bi bi-shield-lock text-muted"></i>
                  </span>
                  <input :type="showConfirmPassword ? 'text' : 'password'"
                         class="form-control border-start-0 border-end-0 ps-0"
                         placeholder="Re-enter password"
                         style="border-color:#e2e8f0;box-shadow:none;">
                  <button class="input-group-text bg-light border-start-0" @click="showConfirmPassword = !showConfirmPassword"
                          style="border-radius:0 12px 12px 0;border-color:#e2e8f0;cursor:pointer;">
                    <i :class="`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`"></i>
                  </button>
                </div>
              </div>
              <div class="form-check mb-4">
                <input class="form-check-input" type="checkbox" id="agreeTerms" style="accent-color:#6366f1;">
                <label class="form-check-label small text-muted" for="agreeTerms">
                  I agree to the <a href="#" class="text-decoration-none fw-medium" style="color:#6366f1;">Terms of Service</a>
                  and <a href="#" class="text-decoration-none fw-medium" style="color:#6366f1;">Privacy Policy</a>
                </label>
              </div>
              <button class="btn w-100 fw-semibold text-white py-2" @click="goToHome"
                      style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;border-radius:12px;font-size:.95rem;">
                Create Free Account <i class="bi bi-arrow-right ms-1"></i>
              </button>
              <p class="text-center text-muted small mt-3 mb-0">
                Already have an account?
                <button class="btn btn-link p-0 small fw-semibold text-decoration-none" style="color:#6366f1;"
                        @click="switchModal('login')">Log in</button>
              </p>
            </div>
          </div>
        </Transition>

      </div>
    </Transition>

  </div>
</template>

<style>
* { box-sizing: border-box; }
body { margin: 0; }

.typing-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6366f1;
  animation: bounce 1.2s infinite ease-in-out;
}
.typing-dot:nth-child(2) { animation-delay: .2s; }
.typing-dot:nth-child(3) { animation-delay: .4s; }

@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-6px); }
}

.nav-link { color: #475569 !important; }
.nav-link:hover { color: #6366f1 !important; }

/* Modal transitions */
.fade-enter-active, .fade-leave-active { transition: opacity .25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-up-enter-active { transition: transform .3s cubic-bezier(.34,1.56,.64,1), opacity .25s ease; }
.slide-up-leave-active { transition: transform .2s ease, opacity .2s ease; }
.slide-up-enter-from { transform: translateY(40px); opacity: 0; }
.slide-up-leave-to { transform: translateY(20px); opacity: 0; }
</style>
