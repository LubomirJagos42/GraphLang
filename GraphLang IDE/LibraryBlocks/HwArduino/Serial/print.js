/**
 *  @author LuboJ
 *  @description Arduino print() - Prints value as human readable text without new line, optional format DEC, HEX, OCT, BIN or number of decimal places (see HwArduino.Serial.Constants.PrintFormat).
 *  C++: Serial.print(value, format)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {polymorphic} value - input port
 *  @param {int} format - input port (optional)
 */
HwArduino.Serial.print = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.print",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "polymorphic";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number, String or text constant.";
        // format
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("format");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = false;
        port.userData.docString = "DEC, HEX, OCT, BIN (PrintFormat selector) or decimal places for float.";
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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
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
        shape = this.canvas.paper.path('M28,17L72,17L72,41L28,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'Hi');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"Hi","font-size":12,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'print');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"print","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydCXAUVf7HvxNARCCAgoBcIUAQ+f+pRVREwI0EkBWVDQiooILigZQIyvmX5S8sh4voWsVKKYqUwmoJKPdys6ywIh6gIofhigSEEigxhsOQzGx/H+nZmTDpecl0z2Smf6l687pfv6s/b77ze0f3S5JP/oSAECi3BJIgf0JACJRbAiLQcts0UjEhAIhA5VsgBMoxARFo7BpHShYCYQmIQMMikghCIHYERKCxYy8lC4GwBBJaoG3btoW4xGcQ9lsexxESWqBx3C5SdWcJxE3urhDozp07IS7xGMSNyiKoqCsEGgEfSSoEYkpABBpT/FK4ELAmIAK15iNXhUBMCSSgQGPKUwoXArYSEIHailMyEwL2EhCB2stTchMCthIQgdqKUzITAvYSEIHay9Plucnt201ABGo3UY38cnNz8cILL6Bx48aoUqWKcqmpqSqM1zSyKHUUPqhxzTXXYMiQIaVOywRMl5aWhhMnTvBUXJQIiECjBNos5rvvvkO7du3w6quvolatWnjkkUeUq169ugq79dZbceDAATO6+C4nIAKN4hegoKAAM2bMwI8//ogPPvgA33zzDd544w3lvv76a8yZMwc//PADxo4di/Pnz9taM740cPr0abz99tu25iuZOUtABOos36DcT506hc8++wwdO3ZE165dg655PB7cd999yMjIwObNm7Fv376g63LiTgL6AnUnH0fumuPM/Pz8y/LmeLRTp064ePEifv7556Drx44dw9NPP43k5GQ1Zq1fvz4mTJiAs2fPBsXjWLF79+5YvHgxGjVqpOI+9dRT2LZtG4qPQX0+H7Zu3ap+FMx8WQd2wZcuXQpeD8pcTqJOQAQaReS1a9cGx5js2t57771Yt24dLly4EFSDMWPGgALu0qWLP3zHjh1o3749FixYgMcffxzvvfce7rrrLrzyyivo27cvfvnlF39cHnz++ed45pln8Oijj2LmzJmgYK+88kpeCnLz5s1Dt27dQMv+8ssv4/3338dzzz2Ho0ePYsCAAdi0aRPkL7YERKBR5F+xYkVMmTIFN9xwA7766iv06tVLTRS1bt1azeCyW1tYWBhUI45Fp06dqsakGzdu9Ity7ty5mD9/vuoOz5o1KyjNb7/9hokTJ2LSpEkYNmwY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",

    jsonDocument: [],

    docString: "<b>print(value, format)</b> - HwArduino.Serial.print<br/>Prints value as human readable text without new line, optional format DEC, HEX, OCT, BIN or number of decimal places (see HwArduino.Serial.Constants.PrintFormat).<ul><li><i>value</i> - Number, String or text constant.</li><li><i>format</i> - DEC, HEX, OCT, BIN (PrintFormat selector) or decimal places for float. Optional.</li></ul><i>Tip:</i> Serial.begin must run before (connect its errorOut). Open Serial Monitor with same baud rate.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value", "format"],
    arduinoOptionalInputs: ["format"],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.print({value}, {format})", "requires": ["format"]}, {"code": "Serial.print({value})", "requires": []}],
    arduinoPythonTemplates: [{"code": "print({value}, end='')", "requires": []}],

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
