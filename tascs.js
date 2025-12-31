const tasks = [];
function addTask(task){
    tasks.push(task);
    console.log("task added :" , task);
}
module.export = {tasks , addTask};