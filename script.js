<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hospital Patient Queue Management</title>
    <link rel="stylesheet" href="style.css">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <header>
            <h1>🏥 Patient Queue Management System</h1>
            <p>Priority Queue Algorithm implementation</p>
        </header>

        <main>
            <section class="add-patient-section">
                <h2>Register New Patient</h2>
                <form id="addPatientForm">
                    <div class="form-group">
                        <label for="name">Patient Name</label>
                        <input type="text" id="name" required placeholder="John Doe">
                    </div>
                    <div class="form-group">
                        <label for="age">Age</label>
                        <input type="number" id="age" required placeholder="35">
                    </div>
                    <div class="form-group">
                        <label for="problem">Health Problem</label>
                        <input type="text" id="problem" required placeholder="Fever and Cough">
                    </div>
                    <div class="form-group">
                        <label for="priority">Priority Level</label>
                        <select id="priority" required>
                            <option value="1">Level 1 - Low (Routine Checkup)</option>
                            <option value="2">Level 2 - Medium (Non-life threatening)</option>
                            <option value="3">Level 3 - High (Urgent Attention)</option>
                            <option value="4" class="emergency-option">Level 4 - Emergency (Critical)</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Add to Queue</button>
                </form>
            </section>

            <section class="queue-section">
                <div class="queue-header">
                    <h2>Current Queue (Waiting)</h2>
                    <button id="callNextBtn" class="btn btn-success">🔔 Call Next Patient</button>
                </div>
                
                <div id="currentPatientAlert" class="alert hidden">
                    <strong>Currently Serving:</strong> <span id="servingName"></span> (<span id="servingProblem"></span>)
                </div>

                <div class="table-container">
                    <table id="queueTable">
                        <thead>
                            <tr>
                                <th>Position</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Problem</th>
                                <th>Priority</th>
                                <th>Time Added</th>
                            </tr>
                        </thead>
                        <tbody id="queueBody">
                            <!-- Rows will be added dynamically -->
                        </tbody>
                    </table>
                    <div id="emptyQueueMsg" class="empty-msg hidden">No patients in queue.</div>
                </div>
            </section>
        </main>
    </div>
    <script src="script.js"></script>
</body>
</html>
