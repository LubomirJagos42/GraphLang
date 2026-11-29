/**
 *  @author LuboJ
 *  @description Arduino readCounter() - Reads number of interrupts counted by handler created by HwArduino.Interrupts.attachInterrupt, value is copied with interrupts disabled.
 *  C++: noInterrupts(); out = *counter; interrupts()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {volatile unsigned long*} counter - input port
 *  @returns {unsigned long} count - output port
 */
HwArduino.Interrupts.readCounter = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Interrupts.readCounter",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // counter
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("counter");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "volatile unsigned long*";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Counter output of attachInterrupt.";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // count
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("count");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.docString = "Number of interrupts since attachInterrupt.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("errorOut");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to errorIn of node which must run after this one.";

        this.persistPorts=false;
    },

    createShapeElement : function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M40,15L30,31L38,31L34,43L50,25L42,25L46,15Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'123');
        shape.attr({"x":63,"y":33,"text-anchor":"middle","text":"123","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Interrupt');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Interrupt","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'count');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"count","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

   applyAlpha: function()
   {
   },

   layerGet: function(name, attributes)
   {
      if(this.svgNodes===null) return null;

      var result=null;
      this.svgNodes.some(function(shape){
         if(shape.data("name")===name){
            result=shape;
         }
         return result!==null;
      });

      return result;
   },

   layerAttr: function(name, attributes)
   {
     if(this.svgNodes===null) return;

     this.svgNodes.forEach(function(shape){
             if(shape.data("name")===name){
                  shape.attr(attributes);
             }
     });
   },

   layerShow: function(name, flag, duration)
   {
      if(this.svgNodes===null) return;

      if(duration){
        this.svgNodes.forEach(function(node){
            if(node.data("name")===name){
                if(flag){
                    node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                }
                else{
                    node.animate({ opacity : 0 }, duration, function () { this.hide() });
                }
            }
        });
      }
      else{
          this.svgNodes.forEach(function(node){
              if(node.data("name")===name){
                   if(flag){node.show();}
                   else{node.hide();}
               }
           });
      }
   },

    getParameterSettings: function()
    {
        return [];
    },

    /**
     * @method
     */
    addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },

    /**
     * @method
     * Return an objects with all important attributes for XML or JSON serialization
     *
     * @returns {Object}
     */
    getPersistentAttributes : function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },

    /**
     * @method
     * Read all attributes from the serialized properties and transfer them into the shape.
     *
     * @param {Object} memento
     * @returns
     */
    setPersistentAttributes : function(memento)
    {
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //size from init(), older schematics stored different sizes which would stretch current shape
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],

    docString: "<b>readCounter(counter)</b> - HwArduino.Interrupts.readCounter<br/>Reads number of interrupts counted by handler created by HwArduino.Interrupts.attachInterrupt, value is copied with interrupts disabled.<ul><li><i>counter</i> - Counter output of attachInterrupt.</li><li><i>count</i> - Number of interrupts since attachInterrupt.</li></ul><i>Tip:</i> Put into loop to read current count.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["counter"],
    arduinoOptionalInputs: [],
    arduinoOutput: "count",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "noInterrupts(); {out} = *{counter}; interrupts()", "requires": []}],
    arduinoPythonTemplates: null,

    /**
     * @description C++ translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.arduinoTranslate("cpp");
    },

    /**
     * @description Python translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.arduinoTranslate("python");
    },

});
