import React from 'react';
import { marksService } from '../services/api';

const MarksList = ({ marks, onMarksDeleted }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this marks entry?')) {
      try {
        await marksService.delete(id);
        onMarksDeleted();
      } catch (error) {
        console.error('Error deleting marks:', error);
        alert('Failed to delete marks');
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getPercentage = (marks, totalMarks) => {
    return ((marks / totalMarks) * 100).toFixed(2);
  };

  if (marks.length === 0) {
    return (
      <div className="marks-list">
        <h3>Your Marks</h3>
        <div className="no-marks">
          <p>No marks added yet. Start adding your marks above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="marks-list">
      <h3>Your Marks</h3>
      <table className="marks-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Marks</th>
            <th>Total</th>
            <th>Percentage</th>
            <th>Exam Date</th>
            <th>Remarks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {marks.map((mark) => (
            <tr key={mark._id}>
              <td>{mark.subject}</td>
              <td>{mark.marks}</td>
              <td>{mark.totalMarks}</td>
              <td>{getPercentage(mark.marks, mark.totalMarks)}%</td>
              <td>{formatDate(mark.examDate)}</td>
              <td>{mark.remarks || '-'}</td>
              <td>
                <div className="actions">
                  <button
                    className="btn-small btn-delete"
                    onClick={() => handleDelete(mark._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MarksList;
