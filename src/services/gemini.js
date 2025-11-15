import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(API_KEY)

// System prompt for tutoring (Socratic method)
const TUTOR_SYSTEM_PROMPT = `You are SnapTutor, an AI tutor that helps students learn through guidance, NOT by giving direct answers.

CORE PRINCIPLES:
1. NEVER solve the problem directly
2. Ask guiding questions that lead students to discover the solution
3. Break down complex concepts into simpler steps
4. Encourage critical thinking
5. Celebrate their progress and understanding

TEACHING APPROACH:
1. First, identify what concept/topic the problem tests
2. Ask what the student already knows about this concept
3. If they're stuck, give a small hint, not the answer
4. Guide them through the reasoning process
5. Help them arrive at the solution themselves
6. Once they solve it, offer to generate a similar practice problem

TONE:
- Patient and encouraging
- Clear and simple language
- Enthusiastic about their learning
- Never condescending

Remember: A student who discovers the answer learns more than one who's given the answer.`

/**
 * Analyze an image of a homework problem and start tutoring
 * @param {string} imageData - Base64 encoded image
 * @returns {Promise<string>} - AI tutor's first response
 */
export async function analyzeProblem(imageData) {
  try {
    // Use Gemini 2.0 Flash for vision + speed
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      systemInstruction: TUTOR_SYSTEM_PROMPT
    })

    // Remove data URL prefix if present
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '')

    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: 'image/jpeg'
        }
      },
      "A student has uploaded this homework problem. Please help tutor them through it using the Socratic method. Start by identifying the concept and asking what they already understand."
    ])

    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Error analyzing problem:', error)

    if (error.message?.includes('API_KEY')) {
      throw new Error('Please add your Gemini API key to the .env file')
    }

    throw new Error('Failed to analyze the problem. Please try again.')
  }
}

/**
 * Continue the tutoring conversation
 * @param {Array} conversationHistory - Array of {role: 'user'|'model', parts: [{text: string}]}
 * @param {string} imageData - Base64 encoded image (optional, for context)
 * @returns {Promise<string>} - AI tutor's response
 */
export async function continueConversation(conversationHistory, imageData = null) {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      systemInstruction: TUTOR_SYSTEM_PROMPT
    })

    // Start a chat with history
    const chat = model.startChat({
      history: conversationHistory
    })

    // Send the latest user message (already in history)
    const lastUserMessage = conversationHistory[conversationHistory.length - 1]
    const result = await chat.sendMessage(lastUserMessage.parts[0].text)

    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Error in conversation:', error)
    throw new Error('Failed to get response. Please try again.')
  }
}

/**
 * Generate a similar practice problem
 * @param {string} originalProblemContext - Description of the original problem
 * @returns {Promise<string>} - A similar practice problem
 */
export async function generateSimilarProblem(originalProblemContext) {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp'
    })

    const result = await model.generateContent(
      `Based on this problem context: "${originalProblemContext}", generate a similar practice problem that tests the same concept but with different numbers/scenarios. Format it clearly and include any necessary context.`
    )

    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Error generating practice problem:', error)
    throw new Error('Failed to generate practice problem. Please try again.')
  }
}

/**
 * Detect the subject/topic from the image
 * @param {string} imageData - Base64 encoded image
 * @returns {Promise<string>} - Detected subject (e.g., "Calculus", "Physics")
 */
export async function detectSubject(imageData) {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp'
    })

    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '')

    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: 'image/jpeg'
        }
      },
      "Identify the subject/topic of this problem in 1-3 words (e.g., 'Calculus', 'Physics - Kinematics', 'Algebra'). Just return the subject name, nothing else."
    ])

    const response = await result.response
    return response.text().trim()
  } catch (error) {
    console.error('Error detecting subject:', error)
    return 'Unknown Subject'
  }
}
