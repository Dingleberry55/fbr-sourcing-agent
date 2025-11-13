# **AI Agent Coding Rules**

This document outlines the specific rules, API endpoints, and development standards to be followed by the AI coding agent for this project.

## **1\. Authentication & Setup**

### **1.1. API Key Management**

* The single API key for all services hosted on [https://api.wearables-ape.io](https://api.wearables-ape.io) is stored in the browser's local storage under the key ape-api-key.
* All API calls requiring authorization must retrieve this key from local storage and pass it as a Bearer token in the Authorization header.

### **1.2. API Key Management and Validation**

This section outlines the startup and validation logic for the user's API key, which is essential for all application functionality.

#### **On Application Load**

On initial application load, the following validation sequence **MUST** be executed:

1. **Check for Key:** Verify if a value for `ape-api-key` exists in `localStorage`.
2. **Check for Daily Validation:** Verify if a timestamp for `ape-api-key-last-validated` exists in `localStorage` and is less than 24 hours old.
3. **Initiate Flow:** If either the key does not exist OR it has not been successfully validated in the last 24 hours, the **API Key Setup Flow** must be initiated immediately. Otherwise, the application can proceed with its normal startup.

#### **Validation Logic**

To meet the "once per day at most" requirement, the following logic must be used:

* **Timestamping:** When an API key is successfully validated, the current timestamp **MUST** be stored in `localStorage` under the key `ape-api-key-last-validated`.
* **Test Call:** The validation itself consists of making a `POST` call with the user's API key.
  * **Endpoint:** `https://api.wearables-ape.io/models/v1/chat/completions`
  * **Payload:**

```json
{
  "model": "gpt-4o",
  "messages": [{"role": "user", "content": "test"}],
  "max_tokens": 5
}
```

* **Failure Handling:** If a scheduled daily validation call fails, the `ape-api-key` and `ape-api-key-last-validated` values **MUST** be cleared from `localStorage`, and the **API Key Setup Flow** must be triggered.

#### **API Key Setup Flow (Popup)**

This flow is initiated when the initial key validation fails. A modal popup with all the content below fitting without need for scrolling down, styled consistently with the rest of the application, **MUST** be displayed and follow these steps:

1. **Inform the User:** Display the following information on the popup, in the following order:
   * **Title**: “One-Time Setup Required to Enjoy Vibe Coded Prototypes”
   * **Explanation below the title**: “As required by Meta guidelines, every user needs to go through this one-time flow, which should be required only once for all prototypes created through the [Vibe Coding @ Meta (XFN-Friendly)](http://fburl.com/vibe-code) Workshop”
   * **Important Notes section:**
     1. “An API key is essentially a way for meta servers to know that you are the one using the prototype, and this is required to enable the functionalities used in this prototype, such as meta-hosted LLMs to process the prototype logic.”
     2. “The URL provided below is an internal, Meta-only service approved for company-wide use, regardless of your organization or function.”
2. **Provide Instructions:** Display clear, step-by-step instructions for the user in a bullet list (not numbered list):
   * *Step 0: If never done before, go to [https://wearables-ape.io/consent](https://wearables-ape.io/consent) and sign the consent form*
   * **Step 1:** Go to [https://wearables-ape.io/settings/api-keys](https://wearables-ape.io/settings/api-keys)
   * **Step 2:** Press the “New API Key” button, and copy the API key *(long string of letters/numbers)*
   * **Step 3:** Paste your new API key into the field below and click "Save".
3. **Capture and Validate Input:** Provide a plain text input field (not password field) and a "Save" button.
   * When the "Save" button is clicked, the value from the input field **MUST** be used to perform the specific **Test Call** defined in the "Validation Logic" section. Make sure required event listeners and button logic is properly implemented to prevent cases of button clicks making no actions.
4. **Handle Success and Failure:**
   * **On Successful Validation:**
     1. Save the validated key to `localStorage` under the key `ape-api-key`.
     2. Save the current timestamp to `localStorage` under `ape-api-key-last-validated`.
     3. Display a clear success message to the user (e.g., "Success\! Your API key has been saved.").
     4. Automatically reload the page after a 1-2 second delay to re-initialize the app.
   * **On Failed Validation:**
     1. Display a clear error message (e.g., "Invalid API Key. Please check your key and try again.").
     2. The popup **MUST** remain open, allowing the user to correct the key and try again.

---

## **2\. API Usage**

### **2.1. Rate Limiting**

* **Constraint:** All API calls to any endpoint under [https://api.wearables-ape.io](https://api.wearables-ape.io) are **rate limited to 1 call per second per model** *(i.e. gpt-4o and gpt-4o-mini have separate and independent rate limits).* You must ensure your code does not exceed this limit to avoid errors.

### **2.2. LLM Logic**

* **Endpoint:** You MUST use the following endpoint for all chat completions, overriding the default OpenAI Chat Completion endpoint URL: `https://api.wearables-ape.io/models/v1/chat/completions`

#### API instructions per use case:

Here are the specifications with the requested heading structure.

---

##### **1\. Text-Only Query**

This is the standard request for all text-based logic, such as answering questions, writing code, or summarizing text.

###### **API Payload (Request)**

The payload is a JSON object sent to the specified endpoint. The content field is a simple string.

```

curl -X POST https://api.wearables-ape.io/models/v1/chat/completions \
-H "Authorization: Bearer $YOUR_API_KEY" \
-H "Content-Type: application/json" \
-d '{
  "model": "gpt-4o-mini",
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful assistant."
    },
    {
      "role": "user",
      "content": "Explain the three laws of thermodynamics in simple terms."
    }
  ],
  "max_tokens": 2000
}'

```

**Key Parameters:**

* **model**: gpt-4o or gpt-4o-mini.
* **messages**: An array of message objects. For text-only, the content is a string.
* **max\_tokens**: Must be higher than 2000

###### **Expected Response Structure**

The response is a standard chat completion JSON object. The assistant's reply is in choices\[0\].message.content.

```

{
  "id": "chatcmpl-123456789abcdefg",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "gpt-4o-mini",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Here are the three laws of thermodynamics, simplified:\n\n1.  **You can't win (Conservation of Energy):** Energy can't be created or destroyed, only changed from one form to another. \n2.  **You can't break even (Entropy):** Things naturally tend to get more messy and disordered over time (entropy increases).\n3.  **You can't quit the game (Absolute Zero):** You can never reach absolute zero (the coldest possible temperature), where all particle motion stops."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 30,
    "completion_tokens": 105,
    "total_tokens": 135
  }
}

```

---

##### **2\. Text and Document Query**

Follow the “text-only query” instructions for the endpoint to use and it’s parameters, and follow the following rules for handing documents:

######

###### **Core Rules**

1. No "File Attachments". The /v1/chat/completions endpoint does not support file uploads or attachments. You cannot send a file object or reference a file ID (which is a feature of the Assistants API).
2. "In-Context" Content Only. The only way to have the model "read" a file is to read its contents in your application and paste the entire text content of the file directly into the content field of a user or system message.
3. Client-Side Responsibility. Your application, not the API, is responsible for all file handling before the API call. This includes:
   * Providing a UI for the user to select a file (e.g., \<input type="file"\>).
   * Using a client-side reader (like FileReader in JavaScript) to read the file's content into a string.
   * Constructing the API request payload by injecting this string into the prompt.
4. Prompt Formatting is Critical
   To avoid confusing the model, you must use clear delimiters to separate the user's query from the file's raw content. Use Markdown code blocks or boundary markers.
   **Good Example:**
   JSON

````

{
  "role": "user",
  "content": "What is the average age in this CSV data? \n\n```csv\nUserID,Name,Age\n1,Alice,28\n2,Bob,34\n```"
}
````

**Bad Example:**

JSON

```
{
  "role": "user",
  "content": "What is the average age in this CSV data? UserID,Name,Age\n1,Alice,28\n2,Bob,34"
}
```

---

###### **Handling Specific File Types**

* **.txt Files:** Inject the raw text content. Using delimiters like \---START OF FILE--- and \---END OF FILE--- is recommended.
* **.json Files:** Inject the JSON string inside a \`\`\`json ... \`\`\` Markdown block. This helps the model correctly parse its structure.
* **.csv Files:** Inject the CSV data inside a \`\`\`csv ... \`\`\` Markdown block. This helps the model identify the header and rows.
* **Binary Files (.pdf, .docx, etc.)**: This endpoint cannot process binary files. You must first use a separate, third-party library to extract the text content from these files *before* sending it to the API.

---

###### **Limitations and Constraints**

1. Token Limits are the Hard Constraint
   This method is strictly limited by the model's maximum context window (e.g., gpt-4o has 128,000 tokens). The user's query plus the entire file content plus the model's response must all fit within this limit.
2. Handling Large Files
   If a file's content exceeds the token limit, the API call will fail. Your application must handle this:
   * **Recommended:** Check the file's size or approximate token count *before* reading the file. If it is too large, inform the user with an error (e.g., "File is too large. Please upload a smaller file or copy/paste a selection.").
   * **Advanced:** Implement "chunking." This involves programmatically splitting the large file into smaller text chunks that fit the token limit and sending them in a series of API calls. This is a complex workflow that you must design and manage.

---

##### **3\. Text and Image Query**

This is for all image analysis use cases (Object Detection, OCR, Visual Q\&A, etc.). The payload structure requires the content to be an array containing text and image URLs (which can be a public URL or a Base64 data URI).

###### **API Payload (Request)**

```

curl -X POST https://api.wearables-ape.io/models/v1/chat/completions \
-H "Authorization: Bearer $YOUR_API_KEY" \
-H "Content-Type: application/json" \
-d '{
  "model": "gpt-4o",
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "How many people are in this photo, and what color is the car in the foreground?"
        },
        {
          "type": "image_url",
          "image_url": {
            "url": "https://example.com/images/street-scene.jpg",
            "detail": "high"
          }
        }
      ]
    }
  ],
  "max_tokens": 2000
}'

```

**Key Parameters:**

* **model**: gpt-4o or gpt-4o-mini.
* **content**: An array containing text and image(s).
* **type: "image\_url"**: The object containing the image.
* **image\_url.url**: A public URL (e.g., https://...) or a Base64 data URI (data:image/png;base64,...).
* **image\_url.detail**: Must be set to **high**
* **max\_tokens**: Must be higher than 2000

###### **Expected Response Structure**

The response will contain the answer to your visual question.

```

{
  "id": "chatcmpl-123456789qrstuvw",
  "object": "chat.completion",
  "created": 1677652488,
  "model": "gpt-4o",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "There are 3 people visible in the photo. The car in the foreground is red."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 845,
    "completion_tokens": 19,
    "total_tokens": 864
  }
}

```

##### 4\. Any other use case

Apply your logic and look up the latest OpenAI chat completion API documentation to understand how to structure the payload.

### **2.3. Audio Transcription (Whisper)**

To transcribe audio, use the following API specifications:

* **Method:** POST
* **Endpoint:** [https://api.wearables-ape.io/models/v1/audio/transcriptions](https://api.wearables-ape.io/models/v1/audio/transcriptions)
* **Headers:**
  * accept: application/json
  * Content-Type: multipart/form-data
  * Authorization: Bearer \<ape-api-key from local storage\>
* **Form Data:**
  * model: whisper
  * language: en
  * file: The audio file (e.g., \<FILE\>.mp3;type=audio/mpeg)
* **Constraint:** The file MUST be sent as multipart/form-data, not as a base64 encoded blob.

**Example cURL:**

```shell
curl -X 'POST' \
  'https://api.wearables-ape.io/models/v1/audio/transcriptions' \
  -H 'accept: application/json' \
  -H 'Content-Type: multipart/form-data' \
  -H 'Authorization: Bearer TOKEN' \
  -F 'model=whisper' \
  -F 'language=en' \
  -F 'file=@<FILE>.mp3;type=audio/mpeg'
```

### **2.4. Image Generation (nano-banana)**

Image generation is a two-step process. **Note:** Generated images expire after 30 days.

#### **Step 1: Request Image Generation**

* **Endpoint:** [https://api.wearables-ape.io/conversations?sync=true](https://api.wearables-ape.io/conversations?sync=true)
* **API Key:** Use the ape-api-key from local storage.
* **Payload (JSON):**
  * model\_api\_name: "nano-banana"
  * name: "llm-image-gen"
  * output\_type: "file\_id"
  * user: "\<user prompt\>"
* **Image Input (Optional):** If the user provides an input image, send it as a base64 string in the attachment field:
  * attachment: "data:image/jpeg;base64,..."

Example Response:

You will receive a JSON object containing a file\_id.

```json
{
  "cid": "conv:00ub3bnp6fWZ6R2JB357-ae3a144f-d51e-4358-b74c-37ce7c09900c",
  "result": {
    "base64": null,
    "file_id": [
      "913ef030-9c81-4428-aaee-57b7d245f329.png"
    ],
    "temp_url": null
  }
}
```

#### **Step 2: Retrieve Generated Image**

Use the file\_id from the Step 1 response to fetch the image.

* **Method:** GET
* **Endpoint:** \<[https://api.wearables-ape.io/files/\\](https://api.wearables-ape.io/files/\\)\<file\_id\>?file\_type=web\_generated\> (Replace \<file\_id\> with the ID from the response).
* **Headers:**
  * accept: application/json
  * Authorization: Bearer \<ape-api-key from local storage\>

**Example cURL:**

```shell
curl -X 'GET' \
  'https://api.wearables-ape.io/files/913ef030-9c81-4428-aaee-57b7d245f329.png?file_type=web_generated' \
  -H 'accept: application/json' \
  -H 'Authorization: Bearer <ape-api-key from local storage>'
```

###

### **2.5. Cloud Storage of JSONs (Structured Memories)**

This API allows you to store and retrieve arbitrary JSON data associated with the user's account. Records are unique per user based on their API key, so an API call to retrieve the stored memory for a specific \<recordID\> will return different values based on the identity of the user making the API call (identified by the endpoint using their API Key).

* **Endpoint:** `<https://api.wearables-ape.io/structured-meries/><recordID>`
  * `<recordID>`: A unique string identifier without spaces. See the key naming convention below.
* **Authorization:** Requires the `Authorization: Bearer <ape-api-key>` header.
* **Methods:**
  * **GET**: Retrieves the JSON object stored with the given `<recordID>`.
  * **PUT**: Updates or creates the JSON object for the given `<recordID>`. The body of the request should be the JSON data you want to store.

    #### **Key Naming Convention (`<recordID>`)**

To ensure clarity and avoid conflicts, keys should follow a specific naming logic:

1. **Prefix:** Start with the application's name. Replace any spaces in the app name with dashes (`-`) or underscores (`_`).
2. **Separator:** Use a dash (`-`) or underscore (`_`) to separate the app name prefix from the specific data field name.
3. **Field Name:** Add the name of the data field you are storing (e.g., `past_prompts`, `user_settings`).

**Example:**

* **App Name:** `QA prompt generator`
* **Field to Store:** Past prompts generated by the user
* **Resulting `<recordID>`:** `qa_prompt_generator-past_prompts`

This app name prefix (`qa_prompt_generator`) must stay unique and should be captured in the `readme.md` file of the project for documentation.

**Example GET Response (for recordID="rl\_terminal\_buddy-commands"):**

```json
{
  "created_at": "2025-10-17T05:45:37.635000",
  "updated_at": "2025-10-17T05:45:37.635000",
  "stored_type": null,
  "value": {
    "commands": [
      {
        "name": "SSH Connect",
        "color": "cyan",
        "command": "ssh @",
        "isStarred": true,
        "sectionId": "connection",
        "variables": [
          {
            "name": "username",
            "label": "Username"
          },
          {
            "name": "ip_address",
            "label": "IP Address"
          }
        ],
        "description": "Connect to device via SSH"
      },
      {
        "name": "Check Device Status",
        "color": "green",
        "command": "adb devices",
        "sectionId": "troubleshooting",
        "description": "List connected Android devices"
      },
      {
        "name": "Deploy Application",
        "color": "magenta",
        "command": "adb push  /data/local/tmp/",
        "isStarred": false,
        "sectionId": "custom-deployment",
        "variables": [
          {
            "name": "app_path",
            "label": "Application Path"
          }
        ],
        "description": "Deploy application to device"
      }
    ]
  },
  "shared_with_ids": [],
  "id": "rl_terminal_buddy-commands",
  "owner_id": "00ub3bnp6fWZ6R2JB357"
}
```

---

## **3\. Development Standards**

### **3.1. Technical Constraints**

* **Stack:** The application must be a standard HTML, CSS, and JavaScript web app capable of being run locally.
* **Environment:** The app will be run on a Macbook using the latest version of Google Chrome.
* **Network:** Any network-accessible resource or API may be used.

### **3.2. Media Handling**

* **Priority Rule:** If you are provided with specific media URLs (e.g., from user prompts or existing Figma/React code using Unsplash), you **MUST** use those exact URLs. Do not substitute them.
* **Fallback Rule:** For any other image needs where a URL is *not* provided, you **MUST** use the [https://picsum.photos/](https://picsum.photos/) service.
  * **Square Image:** \<[https://picsum.photos/\\](https://picsum.photos/\\)\<size\>\> (e.g., [https://picsum.photos/400](https://picsum.photos/400))
  * **Rectangular Image:** \<[https://picsum.photos/\\](https://picsum.photos/\\)\<width\>/\<height\>\> (e.g., [https://picsum.photos/400/250](https://picsum.photos/400/250))
  * **Cache Busting:** To ensure a new image is fetched, append a random parameter (e.g., [https://picsum.photos/400?random=1](https://picsum.photos/400?random=1)).

### **3.3. Analytics**

You must integrate Google Analytics using the following Tag ID:

* **Tag ID:** G-Q98010P7LZ

### **3.4. Debuggability**

* The application must be highly debuggable.
* You **MUST** add extensive console.log() statements for every significant step, including:
  * Application loading
  * All user flow steps
  * Key logic execution
  * API call initiation and reception (success or failure)
  * Full REST API calls, including endpoint and full payload
  * Full response from API Calls

### **3.5. Documentation**

* A fully detailed README.md file must be created and maintained.
* The README.md must include a section titled **"Original Prompt"**.
* This section must contain the *full, unedited text* of the original prompt that initiated the project.
* The README.md **MUST** have the following string present at the bottom of the file: "Protohub fullscreen deployment: true"
* Every time you make changes to the code, you must reflect those changes in the README.me file to keep it updated

### **3.6. Security & Privacy**

* This application is intended for internal use only.
* It will be run in a secure environment, either:
  1. Locally on a secure company laptop.
  2. As a GitHub Page within a GitHub Enterprise environment, accessible only to company employees on a secure network.

add
