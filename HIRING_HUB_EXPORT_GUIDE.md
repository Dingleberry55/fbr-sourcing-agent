# Hiring Hub CSV Export Guide

This guide explains how to export real candidate data from Hiring Hub to use with the FBR Sourcing Agent.

---

## 📋 **Quick Overview**

To test the FBR Sourcing Agent with real candidates, you need to:
1. Export candidate data from Hiring Hub as a CSV
2. Format the CSV with the correct columns
3. Import the CSV into the FBR Sourcing Agent

---

## 🎯 **Step 1: Navigate to Your Role in Hiring Hub**

### **Option A: Direct URL**
If you know your role's Hiring Hub URL:
```
https://www.internalfb.com/intern/hiring/hub/requisitions/[REQ_ID]
```

### **Option B: Navigate Manually**
1. Go to: **https://www.internalfb.com/intern/hiring/hub/**
2. Click **"My Requisitions"** or **"All Requisitions"**
3. Find your **"AI Server Engineer - BigBox"** role
4. Click on the requisition to view candidates

---

## 📥 **Step 2: Export Candidate Data**

### **Method 1: Export from Candidate List (Recommended)**

1. **Navigate to the Candidates Tab:**
   - In your requisition, click the **"Candidates"** tab
   - You should see a list of all applicants

2. **Select Candidates to Export:**
   - **Option A:** Select specific candidates using checkboxes
   - **Option B:** Use "Select All" to export all candidates

3. **Export Options:**
   - Look for an **"Export"** or **"Download"** button (usually top-right)
   - Common locations:
     - Top action bar
     - "More Actions" dropdown menu (⋯)
     - "Bulk Actions" menu

4. **Choose Export Format:**
   - Select **"CSV"** or **"Excel"** format
   - If Excel, you'll convert it to CSV later

5. **Select Fields to Export:**
   - You may see a dialog asking which fields to export
   - **Required fields** (check these boxes):
     - ✅ **Name** / Full Name
     - ✅ **Email** / Contact Email
     - ✅ **Phone** / Contact Phone
     - ✅ **Current Company**
     - ✅ **Current Title** / Job Title
     - ✅ **Location** / Current Location
     - ✅ **Resume** / Resume Text / Profile Summary
     - ✅ **FBR Profile ID** / Candidate ID / Application ID

   - **Optional but helpful:**
     - ⚪ Skills
     - ⚪ Experience Summary
     - ⚪ Education
     - ⚪ LinkedIn URL

6. **Download the File:**
   - Click "Export" or "Download"
   - Save the file to your computer

---

### **Method 2: Manual Data Collection (If Export Not Available)**

If Hiring Hub doesn't have a direct export option for your view:

1. **Open each candidate profile individually**
2. **Copy the following information:**
   - Name
   - Email
   - Phone
   - Current Company
   - Current Title
   - Location
   - Resume/Bio text
   - **FBR Profile ID** (from the URL - see below)

3. **Get FBR Profile ID:**
   - When viewing a candidate's FBR profile, the URL looks like:
     ```
     https://www.internalfb.com/intern/hr/profiles/[FBR_PROFILE_ID]
     ```
   - Copy the `[FBR_PROFILE_ID]` part (e.g., `12345678` or `ABC-123-XYZ`)

4. **Create your own CSV:**
   - Use the template below

---

## 📝 **Step 3: Format Your CSV File**

Your CSV must have these **exact column headers** (case-insensitive):

```csv
Name,Title,Current Company,Resume,Email,Phone,Location,FBR ID
```

### **CSV Template:**

```csv
Name,Title,Current Company,Resume,Email,Phone,Location,FBR ID
John Doe,Senior ML Engineer,Google,10+ years building ML infrastructure. Expert in C++ and distributed systems. Led TensorFlow Serving team.,john.doe@email.com,555-1234,Mountain View CA,12345678
Jane Smith,Staff Engineer,Meta,PhD in CS. 8 years at Meta building Ads ranking. PyTorch expert.,jane.smith@email.com,555-5678,Menlo Park CA,87654321
```

### **Important Notes:**

1. **Column Order Doesn't Matter** - The app looks for column names, not positions
2. **Commas in Text** - If any field contains commas, wrap it in quotes:
   ```csv
   "Doe, John","Senior Engineer, ML","Experience in PyTorch, TensorFlow, and CUDA"
   ```
3. **Multi-line Text** - Keep resume text on one line, or wrap in quotes:
   ```csv
   Name,Resume
   John Doe,"10+ years experience.
   Expert in ML systems.
   Published researcher."
   ```
4. **FBR ID is Critical** - This is what makes the "View FBR Profile" button work!

---

## 🔄 **Step 4: Import into FBR Sourcing Agent**

1. **Open your live app:**
   ```
   https://dingleberry55.github.io/fbr-sourcing-agent/
   ```

2. **Complete API Key Setup** (if first time)
   - Enter your wearables-ape.io API key

3. **Click "Import CSV"** button (in sidebar)

4. **Select your CSV file** from the file picker

5. **Verify import success:**
   - You should see: "✅ Successfully imported X candidates!"
   - Candidate list updates with your real data
   - Total count shows correct number

6. **Test the "View FBR Profile" button:**
   - Click on any candidate
   - Click "View FBR Profile"
   - Should open their **real** FBR profile in a new tab!

---

## 🧪 **Step 5: Test AI Filtering with Real Data**

Now that you have real candidates imported:

1. **Click the "AI Assistant"** button (bottom-right)

2. **Enter your real requirements:**
   ```
   Must Have:
   - 5+ years ML infrastructure experience
   - C++ or Python expert
   - Distributed systems at scale
   - GPU optimization experience
   - Kubernetes/Docker

   Nice to Have:
   - PhD in Computer Science
   - CUDA programming
   - Published research
   - FAANG experience
   - TensorRT or PyTorch
   ```

3. **Click "Filter Candidates"**

4. **Review AI Results:**
   - Check if categorization makes sense
   - Verify "Qualified" candidates meet all must-haves
   - Verify "Not Qualified" are missing key requirements
   - Review AI reasoning for each candidate

5. **Validate Accuracy:**
   - Does the AI separate "good from great to hard no" effectively?
   - Are borderline candidates in "Pending Review"?
   - Any false positives or negatives?

---

## 🔧 **Troubleshooting**

### **Problem: "View FBR Profile" Shows 404**

**Cause:** FBR Profile ID is incorrect or missing

**Solution:**
1. Check your CSV has an "FBR ID" column
2. Verify the IDs are actual FBR profile IDs from Hiring Hub
3. Get the correct ID from the candidate's FBR profile URL:
   ```
   https://www.internalfb.com/intern/hr/profiles/[THIS_IS_THE_ID]
   ```

---

### **Problem: CSV Import Fails**

**Cause:** CSV format issue

**Solution:**
1. Check column headers match exactly: `Name,Title,Current Company,Resume,Email,Phone,Location,FBR ID`
2. Ensure no extra spaces in headers
3. Make sure file is saved as `.csv` (not `.xlsx`)
4. If using Excel, do "Save As" → "CSV (Comma delimited)"

---

### **Problem: Resume Text is Cut Off**

**Cause:** Commas in resume text breaking CSV parsing

**Solution:**
Wrap resume text in double quotes:
```csv
Name,Resume
John Doe,"10+ years experience in ML, distributed systems, and CUDA programming."
```

---

### **Problem: Can't Find Export Option in Hiring Hub**

**Cause:** Permissions or UI differences

**Solutions:**
1. **Check Permissions:** Ensure you have "Hiring Manager" or "Recruiter" access to the req
2. **Try Different Views:**
   - Go to "Candidates" tab
   - Try "Pipeline" view
   - Check "Reports" section
3. **Use Manual Method:** Copy data from individual profiles (see Method 2 above)
4. **Contact Recruiting Ops:** Ask your recruiting ops team for an export

---

## 📊 **Sample CSV for Testing**

If you need to test the import before getting real data, here's a sample CSV:

**Download:** `sample_candidates.csv` (already in your project folder)

**Or create your own:**

```csv
Name,Title,Current Company,Resume,Email,Phone,Location,FBR ID
Sarah Chen,Senior ML Engineer,Google,10 years ML infrastructure. PhD from Stanford. TensorFlow and PyTorch expert.,sarah.chen@email.com,650-555-0101,Mountain View CA,REAL_FBR_ID_1
Michael Rodriguez,Staff Engineer,Meta,8 years at Meta. Built Ads ranking systems. C++ and distributed systems expert.,michael.r@email.com,650-555-0102,Menlo Park CA,REAL_FBR_ID_2
Emily Wang,Principal Engineer,NVIDIA,12 years GPU optimization. CUDA expert. Led TensorRT team.,emily.wang@email.com,408-555-0103,Santa Clara CA,REAL_FBR_ID_3
```

**⚠️ Note:** Replace `REAL_FBR_ID_X` with actual FBR profile IDs from your candidates!

---

## ✅ **Best Practices**

1. **Start Small:** Export 5-10 candidates first to test the workflow
2. **Verify FBR IDs:** Double-check FBR profile IDs before importing
3. **Clean Data:** Remove special characters that might break CSV parsing
4. **Test Import:** Import a small CSV first, verify it works, then do full export
5. **Keep Originals:** Save your original Hiring Hub export before modifying
6. **Document Requirements:** When testing AI filtering, save your requirement text for future reference

---

## 🎯 **Next Steps After Import**

Once you successfully import real candidates:

1. ✅ **Test FBR Profile Integration** - Click "View FBR Profile" buttons
2. ✅ **Run AI Filtering** - Test with your real requirements
3. ✅ **Validate AI Accuracy** - Review categorization results
4. ✅ **Share with Team** - Send app URL to other recruiters for beta testing
5. ✅ **Gather Feedback** - Ask users about AI accuracy and missing features
6. ✅ **Iterate** - Make improvements based on real usage

---

## 📞 **Need Help?**

If you encounter issues:
1. Check this guide's Troubleshooting section
2. Review the main README.md file
3. Check browser console for error messages (F12 → Console tab)
4. Verify CSV format matches the template exactly

---

**Good luck testing with real candidates!** 🚀
