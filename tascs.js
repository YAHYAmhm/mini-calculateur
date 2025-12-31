const tasks = [];
function addTask(task){
    console.log("logging task...")
    tasks.push(task);
    console.log("task added :" , task);
}
module.export = {tasks , addTask};
