### Installation

To install angular, you first need the angular CLI that is provided in npm via the command

```
npm i -g @angular/cli
```

Add the global installation to be able to access the commands from any directory

---

### Project Creation

To create a new project into your application, all you need to do is run the following command

```
ng new <your_app_name>
```

---

### Running the project

Inorder to run the project use the command

```
npm run serve --o

npm run server --open
```

---

### Components in Angular

components are minified code portions that can be reused for consistent UI and code reusability in your application.

Component in Angular consist of 4 type of files

- component_name.component.html -> used to define the html body of the component
  ```
      <p>component-demo works!</p>
  ```
- component_name.component.css -> used to define the typescript part of the component
  ```
    // originally empty
  ```
- component_name.component.spec.ts -> used to test the typescript part of the component

  ```
    import { ComponentFixture, TestBed } from '@angular/core/testing';

    import { ComponentDemo } from './component-demo';

    describe('ComponentDemo', () => {
    let component: ComponentDemo;
    let fixture: ComponentFixture<ComponentDemo>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
        imports: [ComponentDemo]
        })
        .compileComponents();

        fixture = TestBed.createComponent(ComponentDemo);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
    });

  ```

- component_name.component.ts -> used to design the html component of the component

  ```
    import { Component } from '@angular/core';

    @Component({
    selector: 'app-component-demo',
    imports: [],
    templateUrl: './component-demo.html',
    styleUrl: './component-demo.css'
    })
    export class ComponentDemo {

    }
  ```

## Using the component into another file.

- take the selector from the component and use it like an html file ` <app-component-demo></app-component-demo>`
- add the selector Components.ts of the file where you want to use the component.
- add the component to the imports of the file where you want to import the data.

---

### generating components via command Line

- generate a component in a workspace
  `      ng generate component <component_name>`
  -check out all the commands in the angular CLI via the link [Angular CLI Docs](https://angular.dev/cli)
