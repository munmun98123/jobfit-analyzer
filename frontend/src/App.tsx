import React, { useState } from 'react';
import './App.css';

function App() {
  const [jobUrl, setJobUrl] = useState('');
  const [dob, setDob] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setResumeFile(event.target.files[0]);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!jobUrl || !dob || !resumeFile) {
      alert('Please fill in all fields and select a resume file.');
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append('job_url', jobUrl);
    formData.append('dob', dob);
    formData.append('resume_file', resumeFile);


    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (error) {
      console.error('Error during analysis:', error);
      alert('An error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>JobFit Analyzer</h1>
        <p>Enter a job link and your resume to see how well you match!</p>
      </header>
      <main className="App-main">
        <form onSubmit={handleSubmit} className="analyzer-form">
          <div className="form-group">
            <label htmlFor="job-url">Job Post URL (from maukerja.my)</label>
            <input
              type="url"
              id="job-url"
              value={jobUrl}
              onChange={(e) => setJobUrl(e.target.value)}
              placeholder="https://www.maukerja.my/job/..."
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="dob">Your Date of Birth</label>
            <input
              type="date"
              id="dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="resume-file">Upload Resume (PDF)</label>
            <input
              type="file"
              id="resume-file"
              accept=".pdf"
              onChange={handleFileChange}
              required
            />
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>

        {analysisResult && (
          <div className="results">
            <h2>Analysis Results</h2>
            {analysisResult.horoscope_analysis && (
              <div className="result-section">
                <h3>Horoscope Personality</h3>
                <p><strong>{analysisResult.horoscope_analysis.date_range}</strong></p>
                <p>{analysisResult.horoscope_analysis.traits || analysisResult.horoscope_analysis.error}</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;