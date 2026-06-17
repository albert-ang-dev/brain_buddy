<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// --- Settings state ---
const subject = ref('General')
const gradeLevel = ref('High School')
const language = ref('English')
const tone = ref('Friendly')
const darkMode = ref(false)
const notificationsOn = ref(true)

const subjects = ['General', 'Mathematics', 'Science', 'History', 'Literature', 'Programming', 'Languages', 'Economics']
const gradeLevels = ['Elementary', 'Middle School', 'High School', 'College', 'Graduate']
const languages = ['English', 'Spanish', 'French', 'German', 'Filipino']
const tones = ['Friendly', 'Formal', 'Concise', 'Socratic']

// --- Chat state ---
const userInput = ref('')
const isLoading = ref(false)
const chatContainer = ref(null)

const messages = ref([
  {
    role: 'ai',
    text: "Hi! I'm Brain Buddy 👋 I'm here to help you with any subject. What would you like to learn today?"
  }
])

function logout() {
  router.push('/')
}

async function sendMessage() {
  const text = userInput.value.trim()
  if (!text || isLoading.value) return

  messages.value.push({ role: 'user', text })
  userInput.value = ''
  isLoading.value = true

  await nextTick()
  scrollToBottom()

  // Simulate AI response delay (replace with real Gemini API call)
  setTimeout(() => {
    messages.value.push({
      role: 'ai',
      text: `Great question! Here's what I know about "${text}" in the context of ${subject.value}... (Gemini AI response will appear here once connected)`
    })
    isLoading.value = false
    nextTick(() => scrollToBottom())
  }, 1500)
}

function scrollToBottom() {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

function handleEnter(e) {
  if (e.shiftKey) return
  e.preventDefault()
  sendMessage()
}

function clearChat() {
  messages.value = [
    { role: 'ai', text: "Chat cleared! Ask me anything 🚀" }
  ]
}
</script>

<template>
  <div :class="darkMode ? 'bb-dark' : ''" style="min-height:100vh;font-family:'Inter',sans-serif;">

    <!-- TOP NAV -->
    <nav class="navbar py-2 px-3 px-lg-4 border-bottom sticky-top"
         :style="darkMode
           ? 'background:#1a1730;border-color:#2d2a4a !important;'
           : 'background:rgba(255,255,255,.97);backdrop-filter:blur(8px);border-color:#e9ecef !important;'">
      <div class="d-flex align-items-center gap-2">
        <span class="d-flex align-items-center justify-content-center rounded-3"
              style="width:34px;height:34px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
          <i class="bi bi-lightbulb-fill text-white" style="font-size:.9rem;"></i>
        </span>
        <span class="fw-bold fs-5" :style="darkMode ? 'color:#e2e8f0;' : 'color:#1e1b4b;'">
          Brain<span style="color:#6366f1;">Buddy</span>
        </span>
      </div>

      <div class="d-flex align-items-center gap-3 ms-auto">
        <span class="badge rounded-pill px-3 py-2 d-none d-md-inline"
              style="background:#ede9fe;color:#6366f1;font-size:.75rem;">
          <i class="bi bi-stars me-1"></i>Free Plan
        </span>
        <!-- Avatar dropdown -->
        <div class="dropdown">
          <button class="btn p-0 border-0 d-flex align-items-center gap-2" data-bs-toggle="dropdown">
            <img src="https://i.pravatar.cc/36?img=5" class="rounded-circle" style="width:36px;height:36px;">
            <span class="d-none d-md-inline small fw-medium" :style="darkMode ? 'color:#e2e8f0;' : 'color:#374151;'">Jane Doe</span>
            <i class="bi bi-chevron-down small" :style="darkMode ? 'color:#94a3b8;' : 'color:#94a3b8;'"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-end shadow border-0 mt-2" style="border-radius:12px;min-width:180px;">
            <li><a class="dropdown-item small py-2" href="#"><i class="bi bi-person me-2 text-muted"></i>Profile</a></li>
            <li><a class="dropdown-item small py-2" href="#"><i class="bi bi-clock-history me-2 text-muted"></i>Chat History</a></li>
            <li><hr class="dropdown-divider my-1"></li>
            <li>
              <button class="dropdown-item small py-2 text-danger" @click="logout">
                <i class="bi bi-box-arrow-right me-2"></i>Log Out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- MAIN LAYOUT -->
    <div class="d-flex" style="height:calc(100vh - 57px);">

      <!-- LEFT: SETTINGS SIDEBAR -->
      <aside class="d-flex flex-column border-end p-3 overflow-y-auto"
             :style="`width:280px;flex-shrink:0;${darkMode
               ? 'background:#120f24;border-color:#2d2a4a !important;'
               : 'background:#fafafa;border-color:#e9ecef !important;'}`">

        <p class="text-uppercase fw-bold mb-3" style="font-size:.7rem;letter-spacing:1px;color:#6366f1;">
          <i class="bi bi-sliders me-1"></i> Study Settings
        </p>

        <!-- Subject -->
        <div class="mb-3">
          <label class="form-label small fw-semibold mb-1" :class="darkMode ? 'text-light' : ''">Subject</label>
          <select v-model="subject" class="form-select form-select-sm" :class="darkMode ? 'bg-dark text-light border-secondary' : ''"
                  style="border-radius:10px;">
            <option v-for="s in subjects" :key="s">{{ s }}</option>
          </select>
        </div>

        <!-- Grade Level -->
        <div class="mb-3">
          <label class="form-label small fw-semibold mb-1" :class="darkMode ? 'text-light' : ''">Grade Level</label>
          <select v-model="gradeLevel" class="form-select form-select-sm" :class="darkMode ? 'bg-dark text-light border-secondary' : ''"
                  style="border-radius:10px;">
            <option v-for="g in gradeLevels" :key="g">{{ g }}</option>
          </select>
        </div>

        <!-- Language -->
        <div class="mb-3">
          <label class="form-label small fw-semibold mb-1" :class="darkMode ? 'text-light' : ''">Language</label>
          <select v-model="language" class="form-select form-select-sm" :class="darkMode ? 'bg-dark text-light border-secondary' : ''"
                  style="border-radius:10px;">
            <option v-for="l in languages" :key="l">{{ l }}</option>
          </select>
        </div>

        <!-- Tone -->
        <div class="mb-4">
          <label class="form-label small fw-semibold mb-1" :class="darkMode ? 'text-light' : ''">
            Response Tone
            <i class="bi bi-info-circle text-muted ms-1" data-bs-toggle="tooltip"
               title="Controls how Brain Buddy explains things to you."></i>
          </label>
          <div class="d-flex flex-wrap gap-2">
            <button v-for="t in tones" :key="t"
                    class="btn btn-sm"
                    :style="tone === t
                      ? 'background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border:none;border-radius:20px;font-size:.75rem;'
                      : `border-radius:20px;font-size:.75rem;${darkMode ? 'background:#1e1b4b;color:#94a3b8;border-color:#2d2a4a;' : 'background:#f1f5f9;color:#64748b;border:1px solid #e2e8f0;'}`"
                    @click="tone = t">
              {{ t }}
            </button>
          </div>
        </div>

        <hr :style="darkMode ? 'border-color:#2d2a4a;' : ''">

        <!-- Toggles -->
        <p class="text-uppercase fw-bold mb-3 mt-2" style="font-size:.7rem;letter-spacing:1px;color:#6366f1;">
          <i class="bi bi-gear me-1"></i> Preferences
        </p>

        <div class="d-flex justify-content-between align-items-center mb-3">
          <span class="small fw-medium" :class="darkMode ? 'text-light' : ''">
            <i class="bi bi-moon-fill me-2 text-muted"></i>Dark Mode
          </span>
          <div class="form-check form-switch mb-0">
            <input class="form-check-input" type="checkbox" v-model="darkMode"
                   style="cursor:pointer;accent-color:#6366f1;width:2.2em;height:1.1em;">
          </div>
        </div>

        <div class="d-flex justify-content-between align-items-center mb-4">
          <span class="small fw-medium" :class="darkMode ? 'text-light' : ''">
            <i class="bi bi-bell-fill me-2 text-muted"></i>Notifications
          </span>
          <div class="form-check form-switch mb-0">
            <input class="form-check-input" type="checkbox" v-model="notificationsOn"
                   style="cursor:pointer;accent-color:#6366f1;width:2.2em;height:1.1em;">
          </div>
        </div>

        <!-- Active context pill -->
        <div class="rounded-3 p-3 mt-auto"
             :style="darkMode ? 'background:#1e1b4b;' : 'background:#ede9fe;'">
          <p class="small fw-semibold mb-1" style="color:#6366f1;">Active Context</p>
          <p class="small mb-0" :class="darkMode ? 'text-light' : 'text-muted'">
            <i class="bi bi-book me-1"></i>{{ subject }} &middot;
            <i class="bi bi-mortarboard ms-1 me-1"></i>{{ gradeLevel }}
          </p>
          <p class="small mb-0" :class="darkMode ? 'text-light' : 'text-muted'">
            <i class="bi bi-translate me-1"></i>{{ language }} &middot;
            <i class="bi bi-chat-quote ms-1 me-1"></i>{{ tone }}
          </p>
        </div>
      </aside>

      <!-- RIGHT: CHAT COLUMN -->
      <div class="d-flex flex-column flex-grow-1" :style="darkMode ? 'background:#0f0c1e;' : 'background:#fff;'">

        <!-- Chat header -->
        <div class="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
             :style="darkMode ? 'border-color:#2d2a4a !important;' : 'border-color:#e9ecef !important;'">
          <div class="d-flex align-items-center gap-2">
            <span class="d-flex align-items-center justify-content-center rounded-circle"
                  style="width:36px;height:36px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
              <i class="bi bi-lightbulb-fill text-white" style="font-size:.85rem;"></i>
            </span>
            <div>
              <p class="mb-0 small fw-bold" :style="darkMode ? 'color:#e2e8f0;' : 'color:#1e1b4b;'">Brain Buddy AI</p>
              <p class="mb-0" style="font-size:.7rem;color:#10b981;">
                <i class="bi bi-circle-fill me-1" style="font-size:.45rem;"></i>Online · Ready to help
              </p>
            </div>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-sm" @click="clearChat"
                    :style="darkMode ? 'background:#1e1b4b;color:#94a3b8;border:1px solid #2d2a4a;border-radius:10px;' : 'background:#f1f5f9;color:#64748b;border:none;border-radius:10px;'"
                    title="Clear chat">
              <i class="bi bi-trash3 me-1"></i><span class="d-none d-sm-inline small">Clear</span>
            </button>
            <button class="btn btn-sm"
                    :style="darkMode ? 'background:#1e1b4b;color:#94a3b8;border:1px solid #2d2a4a;border-radius:10px;' : 'background:#f1f5f9;color:#64748b;border:none;border-radius:10px;'"
                    title="Export chat">
              <i class="bi bi-download me-1"></i><span class="d-none d-sm-inline small">Export</span>
            </button>
          </div>
        </div>

        <!-- Messages -->
        <div ref="chatContainer" class="flex-grow-1 overflow-y-auto px-3 px-md-5 py-4"
             style="scroll-behavior:smooth;">
          <div v-for="(msg, i) in messages" :key="i"
               :class="['d-flex mb-4', msg.role === 'user' ? 'justify-content-end' : 'justify-content-start']">

            <!-- AI avatar -->
            <span v-if="msg.role === 'ai'"
                  class="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle me-2 align-self-end"
                  style="width:30px;height:30px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
              <i class="bi bi-lightbulb-fill text-white" style="font-size:.65rem;"></i>
            </span>

            <!-- Bubble -->
            <div :style="`max-width:70%;`">
              <div class="px-4 py-3 small"
                   :style="msg.role === 'user'
                     ? 'background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border-radius:18px 18px 4px 18px;'
                     : darkMode
                       ? 'background:#1e1b4b;color:#e2e8f0;border-radius:18px 18px 18px 4px;border:1px solid #2d2a4a;'
                       : 'background:#f1f5f9;color:#1e1b4b;border-radius:18px 18px 18px 4px;'">
                {{ msg.text }}
              </div>
              <p class="mb-0 mt-1 px-1" style="font-size:.68rem;color:#94a3b8;">
                {{ msg.role === 'user' ? 'You' : 'Brain Buddy' }} · Just now
              </p>
            </div>

            <!-- User avatar -->
            <img v-if="msg.role === 'user'"
                 src="https://i.pravatar.cc/30?img=5"
                 class="rounded-circle flex-shrink-0 ms-2 align-self-end"
                 style="width:30px;height:30px;">
          </div>

          <!-- Typing indicator -->
          <div v-if="isLoading" class="d-flex align-items-end gap-2 mb-4">
            <span class="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle"
                  style="width:30px;height:30px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
              <i class="bi bi-lightbulb-fill text-white" style="font-size:.65rem;"></i>
            </span>
            <div class="px-4 py-3 d-flex gap-1 align-items-center"
                 :style="darkMode
                   ? 'background:#1e1b4b;border-radius:18px 18px 18px 4px;border:1px solid #2d2a4a;'
                   : 'background:#f1f5f9;border-radius:18px 18px 18px 4px;'">
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
            </div>
          </div>
        </div>

        <!-- Suggested prompts -->
        <div v-if="messages.length <= 1" class="px-3 px-md-5 pb-3 d-flex flex-wrap gap-2">
          <button v-for="prompt in [
            '🧮 Solve a math problem',
            '🔬 Explain a science concept',
            '📖 Summarize a chapter',
            '💻 Help me debug code'
          ]" :key="prompt"
          class="btn btn-sm"
          :style="darkMode
            ? 'background:#1e1b4b;color:#a5b4fc;border:1px solid #2d2a4a;border-radius:20px;font-size:.78rem;'
            : 'background:#f5f3ff;color:#6366f1;border:1px solid #ede9fe;border-radius:20px;font-size:.78rem;'"
          @click="userInput = prompt.slice(2); $nextTick(() => sendMessage())">
            {{ prompt }}
          </button>
        </div>

        <!-- Input area -->
        <div class="px-3 px-md-5 pb-4 pt-2">
          <div class="d-flex gap-2 align-items-end p-2 rounded-4"
               :style="darkMode
                 ? 'background:#1e1b4b;border:1.5px solid #2d2a4a;'
                 : 'background:#f8fafc;border:1.5px solid #e2e8f0;'">
            <textarea
              v-model="userInput"
              @keydown.enter="handleEnter"
              rows="1"
              class="form-control border-0 bg-transparent small"
              :style="`resize:none;box-shadow:none;max-height:120px;overflow-y:auto;${darkMode ? 'color:#e2e8f0;' : 'color:#1e1b4b;'}`"
              :placeholder="`Ask Brain Buddy anything about ${subject}…`">
            </textarea>
            <div class="d-flex gap-2 flex-shrink-0 pb-1">
              <button class="btn btn-sm"
                      :style="darkMode ? 'background:#312e81;color:#a5b4fc;border:none;border-radius:10px;' : 'background:#ede9fe;color:#6366f1;border:none;border-radius:10px;'"
                      title="Attach file">
                <i class="bi bi-paperclip"></i>
              </button>
              <button class="btn btn-sm text-white"
                      :disabled="!userInput.trim() || isLoading"
                      @click="sendMessage"
                      style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;border-radius:10px;min-width:38px;">
                <i v-if="!isLoading" class="bi bi-send-fill"></i>
                <span v-else class="spinner-border spinner-border-sm" style="width:.8rem;height:.8rem;"></span>
              </button>
            </div>
          </div>
          <p class="text-center mb-0 mt-2" style="font-size:.68rem;color:#94a3b8;">
            Brain Buddy can make mistakes. Verify important information.
          </p>
        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>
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

textarea::placeholder { color: #94a3b8; }

.overflow-y-auto { overflow-y: auto; }

.bb-dark { background: #0f0c1e; }
</style>
