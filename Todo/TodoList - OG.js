import fs from "fs";
import { Readline } from "readline";

const FILE = "task.json";

if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify([]));
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const loadTasks = () => {
  const data = fs.readFileSync(FILE, "utf-8");
  return JSON.parse(data);
};

const saveTasks = (tasks) => {
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
};

const showMenu = () => {
  console.log("\n ################### Todo | Application ################ \n");
  console.log("1. Add Task");
  console.log("2. View Task");
  console.log("3. Delete Task");
  console.log("4. Exit Task \n");
};

rl.question("Choose an Option", handleMenu);

// const addTask = (task) => {
//   const tasks = loadTasks();
//   tasks.push({ task, completed: false });
//   saveTasks(tasks);
//   console.log(`Added task: "${task}"`);
// };

const handleMenu=(option)=>{
    switch(option){
        case '1': rl.question('Add Task',(task)=>{
            const tasks = loadTasks();
            tasks.push({task, done:false});
            saveTasks(tasks);
            console.log('Task added successfully!');
            showMenu();
        });
        break;
        case '2':
            const tasks = loadTasks();
            if(tasks.length ===0){
                console.log('No Task Found.');
            } else {
                tasks.forEach(
                    (t, index)=>{
                        console.log(`${index + 1} ${t.task}`);
                    }
                )
            }
            showMenu();
            break;
            case '3':
               const allTasks = loadTasks();
               if(allTasks.length ===0){
                console.log('No Task to delete.');
                showMenu();
                return;
            } 
            console.log("Task:");
            allTasks.forEach((t, index)=>{
                console.log(`${index + 1}. ${t.task}`);
            }
            );
            rl.question("Enter Task number to delete:", (num)=>
            {
                const index = parseInt(num)-1;
                if(index>=0 && index< allTasks.length){
                    allTasks.splice(index,1);
                    saveTasks(allTasks);
                    console.log("Task Deleted Successfully!");
                }
                else{
                    console.log("Invalid task number.")
                };
                break;
                default:
                    console.log("Invalid Option, Please try again. ");
                    
            }
           
            
    }
}
