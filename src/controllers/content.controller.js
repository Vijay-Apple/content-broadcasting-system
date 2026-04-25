const Content = require('../models/content.model');

exports.uploadContent = async (req, res) => {
    try {
        const { title, subject, description, start_time, end_time, duration } = req.body;

        if (!title || !subject) {
            return res.status(400).json({ message: "Title and subject required" });
        }

        if (!req.file) {
            return res.status(400).json({ message: "File is required" });
        }

        const content = await Content.create({
            title,
            subject,
            description,
            start_time,
            end_time,
            duration: duration || 5,

            file_path: req.file.path,
            file_type: req.file.mimetype,
            file_size: req.file.size,

            uploaded_by: req.user.id,
            status: 'pending'
        });

        res.json({ message: "Content uploaded", content });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};
exports.getPendingContent = async (req, res) => {
  try {
    const contents = await Content.findAll({
      where: { status: 'pending' }
    });

    res.json(contents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Approve content
exports.approveContent = async (req, res) => {
  try {
    const { id } = req.params;

    const content = await Content.findByPk(id);

    if (!content) {
      return res.status(404).json({ message: "Content not found" });
    }

    content.status = 'approved';
    content.approved_by = req.user.id;
    content.approved_at = new Date();

    await content.save();

    res.json({ message: "Content approved", content });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Reject content
exports.rejectContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason) {
      return res.status(400).json({ message: "Rejection reason required" });
    }

    const content = await Content.findByPk(id);

    if (!content) {
      return res.status(404).json({ message: "Content not found" });
    }

    content.status = 'rejected';
    content.rejection_reason = reason;

    await content.save();

    res.json({ message: "Content rejected", content });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLiveContent = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const { subject } = req.query;

    // 1️⃣ Get all eligible content
    let whereClause = {
      uploaded_by: teacherId,
      status: 'approved'
    };

    if (subject) {
      whereClause.subject = subject;
    }

    const contents = await Content.findAll({
      where: whereClause,
      order: [['created_at', 'ASC']]
    });

    // 2️⃣ Filter by time window
    const now = new Date();

    const activeContents = contents.filter(c => {
      if (!c.start_time || !c.end_time) return false;
      return now >= new Date(c.start_time) && now <= new Date(c.end_time);
    });

    if (activeContents.length === 0) {
      return res.json({ message: "No content available" });
    }

    // 3️⃣ Apply rotation logic
    const active = getActiveContent(activeContents);

    if (!active) {
      return res.json({ message: "No content available" });
    }

    res.json({
      id: active.id,
      title: active.title,
      subject: active.subject,
      file_url: active.file_path
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

function getActiveContent(contents) {
  if (!contents.length) return null;

  // Sort by creation or id (consistent order)
  contents.sort((a, b) => a.id - b.id);

  const now = Date.now();

  // total duration (ms)
  let totalDuration = contents.reduce((sum, c) => {
    return sum + (c.duration || 5) * 60 * 1000;
  }, 0);

  // base time (first content start_time)
  const baseTime = new Date(contents[0].start_time).getTime();

  const elapsed = (now - baseTime) % totalDuration;

  let cumulative = 0;

  for (let content of contents) {
    cumulative += (content.duration || 5) * 60 * 1000;

    if (elapsed < cumulative) {
      return content;
    }
  }

  return null;
}

