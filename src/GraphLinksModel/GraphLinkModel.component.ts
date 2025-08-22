import { Component, AfterViewInit } from '@angular/core';
import { GojsService } from '../services/go.service';
@Component({
  selector: 'graph-link',
  templateUrl: './GraphLinkModel.html',
  styleUrls: ['./GraphLinkModel.component.css'],
})
export class GraphModelComponent implements AfterViewInit {
  constructor(private gojs: GojsService) {}
  ngAfterViewInit(): void {
    const goRef = this.gojs.go.GraphObject.make;
    let myDiagram = goRef(this.gojs.go.Diagram, 'go-diagram');
    let nodeArr = [
      { key: 'Company', isGroup: true },
      { key: 'CEO', color: 'green', group: 'Company' },
      { key: 'CTO', color: 'yellow', group: 'Company' },
    ];
    let linkArr = [{ to: 'CTO', from: 'CEO', color: 'red' }];
    myDiagram.model = new this.gojs.go.GraphLinksModel(nodeArr, linkArr);
    myDiagram.nodeTemplate = goRef(
      this.gojs.go.Node,
      'Auto',
      goRef(
        this.gojs.go.Shape,
        'RoundedRectangle',
        new this.gojs.go.Binding('fill', 'color')
      ),
      goRef(
        this.gojs.go.TextBlock,
        { margin: 10 },
        new this.gojs.go.Binding('text', 'key')
      )
    );
    myDiagram.linkTemplate = goRef(
      this.gojs.go.Link,
      goRef(
        this.gojs.go.Shape,
        { strokeWidth: 3 },
        new this.gojs.go.Binding('stroke', 'color')
      ),
      goRef(
        this.gojs.go.Shape,
        { toArrow: 'Standard', stroke: null },
        new this.gojs.go.Binding('stroke', 'color')
      )
    );
  }
}
