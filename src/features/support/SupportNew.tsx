import { useState } from 'react';

export function SupportNew() {
  const [formData, setFormData] = useState({
    subject: '',
    machine: '',
    priority: 'medium',
    description: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="support-new">
      <h1>Create New Support Case</h1>

      <form className="new-case-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Brief description of the issue"
            value={formData.subject}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="machine">Machine *</label>
            <select
              id="machine"
              name="machine"
              value={formData.machine}
              onChange={handleInputChange}
              required
            >
              <option value="">Select a machine...</option>
              <option value="HPX-2000">HPX-2000 Hydraulic Press</option>
              <option value="HAAS-VF4">HAAS VF-4 CNC Mill</option>
              <option value="Dorman">Dorman Conveyor System</option>
              <option value="FX-500">Furnace Unit FX-500</option>
              <option value="KUKA-KR360">KUKA KR 360 Robot</option>
              <option value="Grundfos">Grundfos Industrial Pump</option>
              <option value="Siemens-PLC">Siemens S7-1200 PLC</option>
              <option value="Predictive">Predictive Maintenance System</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority *</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            placeholder="Provide detailed information about the issue, symptoms, and any troubleshooting steps already taken..."
            rows={6}
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Attachments</label>
          <div className="attachments-area">
            <div className="attachment-upload">
              <div className="upload-icon">📎</div>
              <p>Drag and drop files here or click to browse</p>
              <small>Supported: PDF, JPG, PNG, TXT (max 10MB each)</small>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Create Support Case
          </button>
          <button type="button" className="btn-cancel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
