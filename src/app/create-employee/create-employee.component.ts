import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';
@Component({
selector: 'app-create-employee',
templateUrl: './create-employee.component.html',
styleUrls: ['./create-employee.component.css']
})
export class CreateEmployeeComponent implements OnInit {
employee : Employee = new Employee();
constructor(private employeeService : EmployeeService, private route:Router) { }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

onSubmit(){
this.insertEmployee();
console.log(this.employee)
}
insertEmployee(){
this.employeeService.createEmployee(this.employee).subscribe((data: any)=>{
this.goToEmployeeList();
console.log(data);
})
}
goToEmployeeList(){
this.route.navigate(['/employees']);
}

}