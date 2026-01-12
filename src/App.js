import React, { useState } from 'react';
import { BookOpen, Users, Calendar, FileText, Video, MessageSquare, Award, BarChart, Settings, Bell, Search, Clock, CheckCircle } from 'lucide-react';

const AdvancedLMS = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole, setUserRole] = useState('student');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courses] = useState([
    { id: 1, name: 'Data Structures & Algorithms', code: 'CS301', instructor: 'Dr. Smith', progress: 75, grade: 'A', students: 45 },
    { id: 2, name: 'Machine Learning', code: 'CS402', instructor: 'Dr. Johnson', progress: 60, grade: 'B+', students: 38 },
    { id: 3, name: 'Database Systems', code: 'CS305', instructor: 'Dr. Williams', progress: 85, grade: 'A-', students: 52 },
    { id: 4, name: 'Software Engineering', code: 'CS401', instructor: 'Dr. Brown', progress: 70, grade: 'B', students: 41 }
  ]);

  const [assignments] = useState([
    { id: 1, courseId: 1, title: 'Binary Search Tree Implementation', due: '2026-01-15', status: 'pending', grade: null },
    { id: 2, courseId: 2, title: 'Neural Network Project', due: '2026-01-12', status: 'submitted', grade: 92 },
    { id: 3, courseId: 3, title: 'Database Design Project', due: '2026-01-20', status: 'graded', grade: 88 },
    { id: 4, courseId: 4, title: 'Agile Sprint Planning', due: '2026-01-10', status: 'overdue', grade: null }
  ]);

  const [announcements] = useState([
    { id: 1, courseId: 1, title: 'Midterm Exam Schedule', date: '2026-01-08', content: 'Midterm exam will be held on Jan 25th' },
    { id: 2, courseId: 2, title: 'Guest Lecture on Deep Learning', date: '2026-01-07', content: 'Special session with industry expert' },
    { id: 3, courseId: 3, title: 'Lab Session Rescheduled', date: '2026-01-06', content: 'Lab moved to Friday 2 PM' }
  ]);

  const renderDashboard = () => (
    <div className="space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-16">
        <div className="bg-blue-50 p-28 rounded-2xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl text-blue-600 font-semibold mb-8">Enrolled Courses</p>
              <p className="text-9xl font-bold text-blue-900">{courses.length}</p>
            </div>
            <BookOpen className="w-56 h-56 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-green-50 p-28 rounded-2xl border-2 border-green-200 shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl text-green-600 font-semibold mb-8">Completed Assignments</p>
              <p className="text-9xl font-bold text-green-900">12/16</p>
            </div>
            <CheckCircle className="w-56 h-56 text-green-500" />
          </div>
        </div>
        
        <div className="bg-orange-50 p-28 rounded-2xl border-2 border-orange-200 shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl text-orange-600 font-semibold mb-8">Pending Tasks</p>
              <p className="text-9xl font-bold text-orange-900">4</p>
            </div>
            <Clock className="w-56 h-56 text-orange-500" />
          </div>
        </div>
        
        <div className="bg-purple-50 p-28 rounded-2xl border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl text-purple-600 font-semibold mb-8">Average Grade</p>
              <p className="text-9xl font-bold text-purple-900">3.6</p>
            </div>
            <Award className="w-56 h-56 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
        <div className="bg-white p-28 rounded-2xl border-2 shadow-lg">
          <h3 className="text-7xl font-bold mb-20 flex items-center gap-10">
            <Bell className="w-20 h-20 text-blue-600" />
            Recent Announcements
          </h3>
          <div className="space-y-14">
            {announcements.map(ann => (
              <div key={ann.id} className="p-16 bg-gray-50 rounded-xl border-l-4 border-blue-500 hover:bg-gray-100 transition-colors">
                <p className="font-bold text-4xl mb-8">{ann.title}</p>
                <p className="text-2xl text-gray-700 mb-8">{ann.content}</p>
                <p className="text-xl text-gray-500">{ann.date}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-28 rounded-2xl border-2 shadow-lg">
          <h3 className="text-7xl font-bold mb-20 flex items-center gap-10">
            <FileText className="w-20 h-20 text-green-600" />
            Upcoming Assignments
          </h3>
          <div className="space-y-14">
            {assignments.filter(a => a.status === 'pending').map(assignment => (
              <div key={assignment.id} className="p-16 bg-gray-50 rounded-xl flex justify-between items-center hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-bold text-4xl mb-6">{assignment.title}</p>
                  <p className="text-2xl text-gray-600">Due: {assignment.due}</p>
                </div>
                <button className="px-20 py-10 bg-blue-600 text-white text-2xl font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-md">
                  Submit
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-9xl font-bold">My Courses</h2>
        {userRole === 'instructor' && (
          <button className="px-24 py-12 bg-blue-600 text-white text-3xl font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
            Create New Course
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-16">
        {courses.map(course => (
<div key={course.id} className="bg-white p-28 rounded-2xl border-2 hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105" onClick={() => setSelectedCourse(course)}>
            <div className="flex justify-between items-start mb-20">
              <div>
                <h3 className="text-5xl font-bold mb-8">{course.name}</h3>
                <p className="text-3xl text-gray-600">{course.code}</p>
              </div>
              <span className="px-16 py-8 bg-blue-100 text-blue-800 text-3xl rounded-full font-bold shadow-md">
                {course.grade}
              </span>
            </div>
            
            <p className="text-3xl text-gray-700 mb-20 font-medium">Instructor: {course.instructor}</p>
            
            <div className="mb-20">
              <div className="flex justify-between text-3xl mb-8 font-semibold">
                <span>Progress</span>
                <span className="text-blue-600">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-10 shadow-inner">
                <div className="bg-blue-600 h-10 rounded-full transition-all shadow-md" style={{width: `${course.progress}%`}}></div>
              </div>
            </div>
            
            <div className="flex gap-8">
              <button className="flex-1 px-16 py-10 bg-blue-600 text-white text-2xl font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">
                View Course
              </button>
              <button className="px-16 py-10 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors shadow-md">
                <MessageSquare className="w-16 h-16" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAssignments = () => (
    <div className="space-y-20">
      <h2 className="text-9xl font-bold">Assignments</h2>
      
      <div className="bg-white rounded-2xl border-2 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b-2">
              <tr>
                <th className="text-left p-20 text-3xl font-bold">Assignment</th>
                <th className="text-left p-20 text-3xl font-bold">Course</th>
                <th className="text-left p-20 text-3xl font-bold">Due Date</th>
                <th className="text-left p-20 text-3xl font-bold">Status</th>
                <th className="text-left p-20 text-3xl font-bold">Grade</th>
                <th className="text-left p-20 text-3xl font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(assignment => {
                const course = courses.find(c => c.id === assignment.courseId);
                return (
                  <tr key={assignment.id} className="border-t-2 hover:bg-gray-50 transition-colors">
                    <td className="p-20 text-2xl font-semibold">{assignment.title}</td>
                    <td className="p-20 text-2xl">{course?.code}</td>
                    <td className="p-20 text-2xl">{assignment.due}</td>
                    <td className="p-20">
                      <span className={`px-14 py-8 text-xl font-bold rounded-full ${
                        assignment.status === 'graded' ? 'bg-green-100 text-green-800' :
                        assignment.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                        assignment.status === 'overdue' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {assignment.status}
                      </span>
                    </td>
                    <td className="p-20 text-2xl font-bold">
                      {assignment.grade ? `${assignment.grade}/100` : '-'}
                    </td>
                    <td className="p-20">
                      <button className="px-20 py-8 bg-blue-600 text-white text-xl font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">
                        {assignment.status === 'pending' ? 'Submit' : 'View'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderGrades = () => (
    <div className="space-y-20">
      <h2 className="text-9xl font-bold">Grade Report</h2>
      
      <div className="bg-white p-28 rounded-2xl border-2 shadow-lg">
        <div className="mb-32">
          <h3 className="text-7xl font-bold mb-20">Overall Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            <div className="p-24 bg-blue-50 rounded-2xl border-2 border-blue-200 shadow-lg">
              <p className="text-4xl text-blue-600 font-semibold mb-10">Current GPA</p>
              <p className="text-10xl font-bold text-blue-900">3.6</p>
            </div>
            <div className="p-24 bg-green-50 rounded-2xl border-2 border-green-200 shadow-lg">
              <p className="text-4xl text-green-600 font-semibold mb-10">Credits Completed</p>
              <p className="text-10xl font-bold text-green-900">96</p>
            </div>
            <div className="p-24 bg-purple-50 rounded-2xl border-2 border-purple-200 shadow-lg">
              <p className="text-4xl text-purple-600 font-semibold mb-10">Class Rank</p>
              <p className="text-10xl font-bold text-purple-900">12/150</p>
            </div>
          </div>
        </div>

        <h3 className="text-7xl font-bold mb-20">Course Grades</h3>
        <div className="space-y-16">
          {courses.map(course => (
            <div key={course.id} className="p-20 border-2 rounded-2xl flex justify-between items-center hover:bg-gray-50 transition-colors shadow-md">
              <div>
                <p className="font-bold text-4xl mb-6">{course.name}</p>
                <p className="text-3xl text-gray-600">{course.code}</p>
              </div>
              <div className="text-right">
                <p className="text-8xl font-bold text-blue-600">{course.grade}</p>
                <p className="text-2xl text-gray-600 mt-6">{course.progress}% Complete</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-screen h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b-2 shadow-lg z-50 flex-shrink-0">
        <div className="w-full px-32 py-16">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-16">
              <BookOpen className="w-40 h-40 text-blue-600" />
              <h1 className="text-8xl font-bold text-gray-900">University LMS</h1>
            </div>
            
            <div className="flex items-center gap-20">
              <div className="relative">
                <Search className="w-10 h-10 absolute left-12 top-8 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search courses..." 
                  className="pl-32 pr-16 py-8 border-2 rounded-xl w-96 text-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-md"
                />
              </div>
              
              <button className="p-8 hover:bg-gray-100 rounded-xl relative transition-colors">
                <Bell className="w-16 h-16" />
                <span className="absolute top-6 right-6 w-6 h-6 bg-red-500 rounded-full"></span>
              </button>
              
              <select 
                value={userRole} 
                onChange={(e) => setUserRole(e.target.value)}
                className="px-16 py-8 border-2 rounded-xl text-2xl font-semibold cursor-pointer hover:bg-gray-50 transition-colors shadow-md"
              >
                <option value="student">Student View</option>
                <option value="instructor">Instructor View</option>
                <option value="admin">Admin View</option>
              </select>
              
              <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-4xl shadow-lg">
                JD
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex gap-16 p-16">
        {/* Sidebar */}
        <div className="w-full flex-none bg-white rounded-2xl border-2 shadow-xl p-16 overflow-y-auto flex-shrink-0" style={{width: '500px'}}>
          <nav className="space-y-8">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-12 px-16 py-12 rounded-xl transition-all text-2xl font-bold ${
                  activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600 shadow-lg scale-105' : 'hover:bg-gray-50'
                }`}
              >
                <BarChart className="w-16 h-16" />
                <span>Dashboard</span>
              </button>
              
              <button
                onClick={() => setActiveTab('courses')}
                className={`w-full flex items-center gap-12 px-16 py-12 rounded-xl transition-all text-2xl font-bold ${
                  activeTab === 'courses' ? 'bg-blue-50 text-blue-600 shadow-lg scale-105' : 'hover:bg-gray-50'
                }`}
              >
                <BookOpen className="w-16 h-16" />
                <span>Courses</span>
              </button>
              
              <button
                onClick={() => setActiveTab('assignments')}
                className={`w-full flex items-center gap-12 px-16 py-12 rounded-xl transition-all text-2xl font-bold ${
                  activeTab === 'assignments' ? 'bg-blue-50 text-blue-600 shadow-lg scale-105' : 'hover:bg-gray-50'
                }`}
              >
                <FileText className="w-16 h-16" />
                <span>Assignments</span>
              </button>
              
              <button
                onClick={() => setActiveTab('grades')}
                className={`w-full flex items-center gap-12 px-16 py-12 rounded-xl transition-all text-2xl font-bold ${
                  activeTab === 'grades' ? 'bg-blue-50 text-blue-600 shadow-lg scale-105' : 'hover:bg-gray-50'
                }`}
              >
                <Award className="w-16 h-16" />
                <span>Grades</span>
              </button>
              
              <button
                onClick={() => setActiveTab('calendar')}
                className={`w-full flex items-center gap-12 px-16 py-12 rounded-xl transition-all text-2xl font-bold ${
                  activeTab === 'calendar' ? 'bg-blue-50 text-blue-600 shadow-lg scale-105' : 'hover:bg-gray-50'
                }`}
              >
                <Calendar className="w-16 h-16" />
                <span>Calendar</span>
              </button>
              
              <button className="w-full flex items-center gap-12 px-16 py-12 rounded-xl hover:bg-gray-50 transition-all text-2xl font-bold">
                <Video className="w-16 h-16" />
                <span>Live Classes</span>
              </button>
              
              <button className="w-full flex items-center gap-12 px-16 py-12 rounded-xl hover:bg-gray-50 transition-all text-2xl font-bold">
                <MessageSquare className="w-16 h-16" />
                <span>Discussions</span>
              </button>
              
              <button className="w-full flex items-center gap-12 px-16 py-12 rounded-xl hover:bg-gray-50 transition-all text-2xl font-bold">
                <Users className="w-16 h-16" />
                <span>People</span>
              </button>
              
              <button className="w-full flex items-center gap-12 px-16 py-12 rounded-xl hover:bg-gray-50 transition-all text-2xl font-bold">
                <Settings className="w-16 h-16" />
                <span>Settings</span>
              </button>
            </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-24 w-full p-20">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'courses' && renderCourses()}
            {activeTab === 'assignments' && renderAssignments()}
            {activeTab === 'grades' && renderGrades()}
            {activeTab === 'calendar' && (
              <div className="bg-white p-32 rounded-2xl border-2 shadow-lg w-full">
                <h2 className="text-9xl font-bold mb-16">Academic Calendar</h2>
                <p className="text-4xl text-gray-600">Calendar view with upcoming deadlines and events</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedLMS;