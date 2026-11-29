/**
 *  @author LuboJ
 *  @description Arduino analogWriteResolution() - Sets resolution in bits of analogWrite() (SAMD, Due, STM32, Renesas boards, not AVR).
 *  C++: analogWriteResolution(bits)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} bits - input port
 */
HwArduino.IO.Analog.analogWriteResolution = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Analog.analogWriteResolution",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // bits
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bits");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Resolution 1..32 bits, default 8 (0..255).";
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

        // Line
        shape = this.canvas.paper.path('M27,29L41,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M37,25L41,29L37,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M46,40L46,34L52,34L52,28L58,28L58,22L64,22L64,16L70,16');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Analog');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Analog","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'writeRes');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"writeRes","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>analogWriteResolution(bits)</b> - HwArduino.IO.Analog.analogWriteResolution<br/>Sets resolution in bits of analogWrite() (SAMD, Due, STM32, Renesas boards, not AVR).<ul><li><i>bits</i> - Resolution 1..32 bits, default 8 (0..255).</li></ul><i>Tip:</i> Not available on AVR (Uno, Nano).<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["bits"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "analogWriteResolution({bits})", "requires": []}],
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
