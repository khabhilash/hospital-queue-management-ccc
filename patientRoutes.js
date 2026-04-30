const Patient = require('../models/Patient');
const PriorityQueue = require('../utils/PriorityQueue');

// Add a new patient
exports.addPatient = async (req, res) => {
    try {
        const { name, age, problem, priority } = req.body;
        
        const newPatient = new Patient({
            name,
            age,
            problem,
            priority: parseInt(priority)
        });

        await newPatient.save();
        res.status(201).json({ message: 'Patient added successfully', patient: newPatient });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add patient' });
    }
};

// Get all patients in queue (sorted by priority using Priority Queue logic)
exports.getQueue = async (req, res) => {
    try {
        const patients = await Patient.find({ status: 'waiting' });
        
        // Use Priority Queue Algorithm to sort them
        const pq = new PriorityQueue();
        patients.forEach(p => pq.enqueue(p));

        const sortedQueue = pq.getSortedQueue();
        
        res.status(200).json(sortedQueue);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch queue' });
    }
};

// Call the next patient (highest priority)
exports.serveNextPatient = async (req, res) => {
    try {
        const patients = await Patient.find({ status: 'waiting' });
        
        if (patients.length === 0) {
            return res.status(404).json({ message: 'Queue is empty' });
        }

        // Build priority queue
        const pq = new PriorityQueue();
        patients.forEach(p => pq.enqueue(p));

        // Get patient with highest priority
        const nextPatient = pq.dequeue();

        if (nextPatient) {
            // Update status in DB
            const updatedPatient = await Patient.findByIdAndUpdate(
                nextPatient._id,
                { status: 'served' },
                { new: true }
            );
            res.status(200).json({ message: 'Next patient called', patient: updatedPatient });
        } else {
            res.status(404).json({ message: 'Queue is empty' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to serve next patient' });
    }
};
