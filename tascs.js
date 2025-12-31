const tasks = [];
function addTask(task){
    console.log("logging task...")
    if(!task){
        console.log("Empty task not allowed");
        return;
    }
    tasks.push(task);
    console.log("task added :" , task);
}
module.export = {tasks , addTask};
