<p align="center">
<a href="https://www.frankfurt-university.de/de/hochschule/fachbereich-2-informatik-und-ingenieurwissenschaften/kontakt/professorinnen-und-professoren-im-fachbereich-2/eicke-godehardt/thunderbird-add-on/" target="blank"><img src="https://www.frankfurt-university.de/typo3conf/ext/dkd_fuas/Resources/Public/Images/logo.svg" width="120" alt="FRA UAS Logo" /></a>
</p>

# Plugin ideas for the "SmartMail" project

Im Folgenden sind die Plugin Ideen für das "SmartMail" Projekt aufgelistet:

1. **Automatic Email Categorization:**
    - An add-on that automatically categorizes emails into categories like work, advertising, social, etc.
    - implement sorting and better filter options
    - categorization by sender, subject, attachments, or custom filters
    - implementation: Use simple keyword analysis to categorize emails


2. **Email Reminder System:**
    - A handy add-on that keeps you on top of your communication by setting reminders for unanswered emails.
    - implementation: Set a timer that triggers a notification after a certain time if an email remains unanswered.


3. **Email Analysis Tool:**
    - Main functionalities:
      1. **Number of Received and Sent Emails**
         - Filter by day, week, month, year
      2. **Response Times**
         - Average response times between to two participants
         - Filters: day, week, month, year, recipient
      3. **Most Frequent Contacts**
      4. **Email distributions**
         - Analysis of Emails by Categories
         - Example: 10% of emails were spam
      5. **Productivity Analysis**
         - At what times were the most emails received and sent?
      6. **Trend Analysis**
         - Visualization of Changes in Email Usage
         - Example: 120 more emails sent last month, especially with this person
   
   - Technologies:
     - **Database**: SQLite Well-suited for storing metadata
     - **Visualization**: Chart.js
     - **Reports**: jsPDF for generating reports in PDF format

   - Procedure:
     - Create Database Tables to Store Metadata: Sender, Recipient, Subject, Date, Time, Tags 
     - Capture Email Metadata (via Thunderbird API)
     - Implement Functions for Further Data Analysis 
     - Filter Options (Frontend or Backend?)

   - Additional Features:
     - Filters 
     - Notifications for Specific Events?


4. **Task Management Integration**
   - Main functionalities:
     1. **To-do list**
     2. **Linking tasks with email conversations**
     3. **Email to task:** Ability to directly convert an email into a task
     4. **Synchronization:** Two-way synchronization between Thunderbird and the task management app.
     5. **Notifications:** Reminders and notifications for upcoming tasks

   - Procedure:
     - Use APIs: Use APIs of respective task management apps to enable integration
     - UI components: Develop UI components for displaying and managing tasks within Thunderbird
     - Synchronization logic: Implement logic for continuous synchronization of tasks and emails
