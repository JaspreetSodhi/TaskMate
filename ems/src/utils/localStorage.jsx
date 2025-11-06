//localStorage.clear()

const employees = [
  {
    "id": "E001",
    "firstName": "Aarav",
    "email": "e@e.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
      },
    "tasks": [
      {
        "taskTitle": "Task 1",
        "taskDescription": "Complete the project documentation.",
        "taskDate": "2024-12-15",
        "category": "Documentation",
        "active": true,
        "new": true,
        "completed": false,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 2",
        "taskDescription": "Update the software version.",
        "taskDate": "2024-12-16",
        "category": "Development",
        "active":false,
        "new": false,
        "completed": true,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 3",
        "taskDescription": "Attend team meeting.",
        "taskDate": "2024-12-17",
        "category": "Meeting",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        
      }
    ]
  },
  {
    "id": "E002",
    "firstName": "Ishaan",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Task 1",
        "taskDescription": "Fix bug in the API.",
        "taskDate": "2024-12-15",
        "category": "Bug Fix",
        "active":false ,
        "new":false,
        "completed": true,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 2",
        "taskDescription": "Review code for feature X.",
        "taskDate": "2024-12-18",
        "category": "Code Review",
        "active": true,
        "new": true,
        "completed": false,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 3",
        "taskDescription": "Deploy the update to production.",
        "taskDate": "2024-12-19",
        "category": "Deployment",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        "taskType": "Active"
      }
    ]
  },
  {
    "id": "E003",
    "firstName": "Priya",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": {
      "active": 3,
      "newTask": 2,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Task 1",
        "taskDescription": "Research new marketing strategies.",
        "taskDate": "2024-12-15",
        "category": "Marketing",
        "active": true,
        "new": true,
        "completed": false,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 2",
        "taskDescription": "Prepare social media content for next week.",
        "taskDate": "2024-12-17",
        "category": "Content Creation",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 3",
        "taskDescription": "Contact influencers for collaboration.",
        "taskDate": "2024-12-18",
        "category": "Outreach",
        "active": true,
        "new": true,
        "completed": false,
        "failed": false,
        
      },
      {
        "taskTitle": "Task 4",
        "taskDescription": "Analyze campaign results from last month.",
        "taskDate": "2024-12-20",
        "category": "Analytics",
        "active": false,
        "new": false,
        "completed": true,
        "failed": false,
       
      }
    ]
  },
  {
    "id": "E004",
    "firstName": "Ananya",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": {
      "active": 3,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Task 1",
        "taskDescription": "Develop the front-end UI for the new feature.",
        "taskDate": "2024-12-15",
        "category": "Frontend Development",
        "active": true,
        "new": true,
        "completed": false,
        "failed": false,
        "taskType": "New"
      },
      {
        "taskTitle": "Task 2",
        "taskDescription": "Test new version of the mobile app.",
        "taskDate": "2024-12-16",
        "category": "Testing",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        "taskType": "Active"
      },
      {
        "taskTitle": "Task 3",
        "taskDescription": "Update the database schema for new feature.",
        "taskDate": "2024-12-18",
        "category": "Database",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        "taskType": "Active"
      }
    ]
  },
  {
    "id": "E005",
    "firstName": "Sanya",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": {
      "active": 4,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Task 1",
        "taskDescription": "Review and improve the onboarding process.",
        "taskDate": "2024-12-15",
        "category": "HR",
        "active": true,
        "new": true,
        "completed": false,
        "failed": false,
        "taskType": "New"
      },
      {
        "taskTitle": "Task 2",
        "taskDescription": "Schedule one-on-one meetings with team members.",
        "taskDate": "2024-12-17",
        "category": "Scheduling",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        "taskType": "Active"
      },
      {
        "taskTitle": "Task 3",
        "taskDescription": "Conduct employee satisfaction survey.",
        "taskDate": "2024-12-19",
        "category": "Survey",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        "taskType": "Active"
      },
      {
        "taskTitle": "Task 4",
        "taskDescription": "Organize a team-building event.",
        "taskDate": "2024-12-22",
        "category": "Event Management",
        "active": true,
        "new": false,
        "completed": false,
        "failed": false,
        "taskType": "Active"
      }
    ]
  }
];

          
const admin=[{
          "id": "A001",
          "email": "admin@example.com",
          "password": "123"
}];

export const setLocalStorage= ()=>{
  localStorage.setItem('employees',JSON.stringify(employees))
  localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage= ()=>{
  const employees= JSON.parse(localStorage.getItem('employees'))
  const admin= JSON.parse(localStorage.getItem('admin'))

  return {employees,admin}
}



      
      
  