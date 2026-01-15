const Contact = require('../models/Contact');

// Saare contacts fetch karne ke liye
exports.getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        // Direct contacts array bhej rahe hain
        res.status(200).json(contacts);
    } catch (err) {
        console.log("Error in getContacts:", err);
        res.status(500).json({ message: 'List nahi aa rahi, check database' });
    }
};

exports.getContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Bhai, ye contact nahi mila' });
        }
        res.status(200).json(contact);
    } catch (err) {
        res.status(400).json({ message: 'ID galat hai search ke liye' });
    }
};

// New contact save karne ka logic
exports.createContact = async (req, res) => {
    try {
        console.log("Adding new contact:", req.body);
        const contact = await Contact.create(req.body);
        res.status(201).json(contact);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Email pehle se hi saved hai' });
        }
        res.status(400).json({ message: err.message });
    }
};

// @desc    Update contact
// @route   PUT /api/contacts/:id
exports.updateContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!contact) {
            return res.status(404).json({ success: false, message: 'Contact not found' });
        }
        res.status(200).json({ success: true, data: contact });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Delete contact
// @route   DELETE /api/contacts/:id
exports.deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            return res.status(404).json({ success: false, message: 'Contact not found' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, message: 'Server Error' });
    }
};
