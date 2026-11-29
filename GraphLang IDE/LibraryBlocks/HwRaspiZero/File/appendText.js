/**
 *  @author LuboJ
 *  @description appendText(fileName, content)
 *  Appends content at end of file (file is created when missing), opened and closed inside node, good for log files.
 *  C++: [](const std::string& n, const std::string& c){ std::ofstream f(n, std::ios::binary | std::ios::app); f << c; return (bool)f; }({fileName}, {content})
 *  python: graphlang_file_write_all({fileName}, {content}, "a")
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} fileName - input port, Path to file.
 *  @param {string} content - input port, Text to append, add "\n" for new line.
 *  @returns {bool} ok - output port, True when written.
 */
HwRaspiZero.File.appendText = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.File.appendText",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // fileName
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fileName");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Path to file.";
        // content
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("content");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Text to append, add \"\\n\" for new line.";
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
        // ok
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("ok");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True when written.";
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
        shape = this.canvas.paper.path('M42,16L54,16L60,22L60,42L42,42Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M54,16L54,22L60,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,27L56,27');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,31L56,31');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,35L56,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M28,29L38,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M34,25L38,29L34,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"+");
        shape.attr({"x":33,"y":22,"text-anchor":"middle","text":"+","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"File");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"File","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"append");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"append","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdCXRURbr+G9ERxSCgsidhCyig4chxhTfIZhAfqyyKoqI4gjKG5ciE7T0ggHBQUcAJyOITfHoAIYRhCSCjDLgveBggRraQhE02Y4BzgHRPfZWuprvTS3X37e707T8nf1fdqr+2r+53/1puV1ch/mMEGIFKiwATtNJ2DVeMESBigvJdwAhUYgSYoJW4c7hqjAATNHr3AJfMCPhFgAnqFyJWYASihwATNHrYc8mMgF8ETE3Q1NRUG4v5MfB7l8ewgqkJGsP9wlUPLwIxk3tcEPSnn34iFvNhEDMsC6GicUHQEPDhpIxAVBFggkYVfi6cEfCNABPUNz4cywhEFQETEjSqeHLhjIChCDBBDYWTM2MEjEWACWosnpwbI2AoAkxQQ+HkzBgBYxFgghqLZ5znxs03GgEmqNGIGpDfhg0bqFq1an4FeijuxRdfpNq1a8uXMXCNlzJw/eabb+KSJYYRYIJW4s5r27YtDR061Ks0atSI+M/cCDBBK3H/9uvXjxYsWOBV7r77bln7xYsX05kzZwiElgH8YRoEmKCm6UpuiBkR0CeoGVtvkja5z0G9NaukpIQmTJhA9erVk/PbhIQEGjFiBJ08edJbEg6PMgJM0Ch3QKSKP3r0KD3yyCP01ltv0WOPPUYffvghDRs2jFasWEFdunQhxEeqLlyOPgJMUH2sIq45ceJEaek8reiqFVydStlsNpo3bx7t37+fli9fTkuWLKH+/fsTVnk/++wzOnbsGKGsq1ev6mTHOhFEgAkaQbADLQqLPt5WcQNZwT1+/Djl5ORQ+/btKS0tzaUaKKNbt260Y8cOKiwsdInji+gjwASNfh94rYFjFdfDSq5awfWa2CkCc8zTp0+T1WqlrVu30tq1ax2yfv16unTpklwFBpGdkrG3EiDABK0EnRDuKmAIe/HiRdq1axc99dRTFSQ3N5cwvD137ly4q8L5B4gAEzRAwGJRvW7dunIuixVbWEtv0qNHj1hsnqnrzAQ1dfeWN65WrVqELZU9e/ZQaWlpeaD9E5Zz8ODBlJqaKheR7MHsVBIEmKCVpCPCWQ0sKHXv3p127txJGzduJKzqqvK2b99O2dnZlJiYSMnJySqYXYVAlF0maJQ7IBLFV61alTIyMqhp06b07LPPEl5sWLVqFY0ZM4aeeOIJaV0nT54sh8GRqA+XoY8AE1Qfq5jWhIXEItHo0aOlFR0yZAhlZWVR586d5RZLu3btYrp9Zq08E7QS9iwWa7CQAwunUz33l+Wxt4mX593TYx46ffp0wnYK8r9w4YLcbmnevLlOMawTBQSYoFEAnYtkBHQRiGuC6oLEeoyAMwINGjTIatiwYUSGHUxQZ+TZzwjoIfAXsRKeL4j693ATlQmq1yGsxQh4QuDlcBPVJ0Hr16//vKdacRgjwAi4IBA2ovokqMViWSrM+B4mqktnhO0Cq6/hFnyj5ezZs2Frg27GJtUznKg+CWoHsTUT1Y6ECRxsrYwcOZKYpGHtTMOIqkNQurFJC7SGiQoUIiA4NjMcoqq+b98+YpIqNMLqhkxULYI2+b/NVP9vs+lPjVPQGiYqUIhhadWqFTFJI9qBQRNVi6BUZqUaaf2o6bJNVG/cLCZqRPvW+MLeffddYpIaj6tGjgETVYug1qtWsl0tI6twa3TtQ43f30D1xs6kPyXLvVp3i6pRT1aJJgK1atUiJmk0e4C0iapFUJuwoLYyG8GSwrWJ64Sufanxwn9Q3dEzmKhR7evgCmeSBoebr1RNlubSrT0G+VJxj/NLVD2CCstps1tQuDan64TOvSlpQQ7VSc+kG5KaowJsUYFCDAiT1NhOqlonke4YMZmSF22iGt0HBpK5V6LqEdQqhriwoHbXZnfJ7uI6oVMfSp6fTXX+CqI2Q+UkUZOSkmwtW7a0paamRlxQiXALjq5Ux2LCH+7yjM7fDCSN9L3ltQ/sfLi+niDqcEHUhRupRlpoRNUjqLCesJxW4ULgh8APgR8i/aKSJEbDXhvBEeFEIKi8zUDSoBpucCLc/xBwwSE2a0il6BFUWE9YSZtwna2m83XJtrV09K996dT8yXT56AFU6t82m21oQUGBJS8vz7J79+6ICyrBoodALJM00veWN0QVHy4XHaFTWdOo4JX/ppLcVd7UPYVnWSyWlOLi4uFFRUW/QkGPoMJy2pzmneVPBzHsFeG/C2IWjhLEfO9/6HLhNWKKQtocO3ZsGQphiQ0EYpmklQHhy4WHBTEz6ejInlSyJTRiqvZUUR5fLp4MNrFya4MFtbsl27OpaGx/Op01RRDzIJJLi2lmYp44cYJSUlLk2T1q3omfTEDjIfCrcLg4sd39FD3oRVt8ve+LI1D27t0rq4iXGXr27Cn9/OEfgcJRvemPbav9K17TyHK3mNeiyn16BBWW0mq3oCX/XEdF4wbQ6UVT6XJRfBCzHKrY/wzm3CG8uxv7LY9ICwIpxC8xVWZ6BBULP6Vf5FDx+EF0ZvE0usLEVPjFlPv+++9TIO/4xlTjYqOy2sRUzdEi6LGJT9GZpZl0pfgQ0pl+KItGehKc0J6fny9/ywSHbkEyMzMdqvAjTMmWLVuoevXqjnj2xC0CARNTIaVF0HgnpgKLXUYgQASCJqYqR4egcWsxFUi6Ln4MF7+7Gchvd+rmzXoxhUDIxFSt9UlQ7GOaeVVWgeDf1dPAWbQHDhwgrObi5Ha9VKxlIgQMI6bCxCdBeR9TweTdxeHQ2Erp0KED1a5d26E4Y8YMYpI64DC7x3BiKsB8ElQpsesbgeuuu47wkwruWiDpypUr3YP52jwIhI2YCiImqEIiRDctLY3Gjx9fIZeZM2eyJa2ASswHLPT3goFRLWSCGoWkyAcLRJ5ICksaynD36aefJl9v/4QSh7xF1Svxf+WrmliXeVm9Kxvu2vkkKB+3GTj84SJp4DXhFGZAwCdBhRnnc3GD6GWjSYrtm0DeAApEF3kH0UROEiEEfBLUXgf5xet4O8A6JyeHOnXqFPTQEsNaO34uDsLxE4AugXzBCHhBQIegcXku7ty5c+ncuXNeYAsteM2aNWS1WkPLhFPHBQJaBA3bubhxATE3khEIHgEtguI0v3g7Fzc9PZ1q1qwZPLI+Uvbt25eqVNGD3kc2HBUHCGjdJeq7oHBrxMm5uPii8vbt2wP6epbz4oyn7RbcTwifMGECvCyMgF8EtAhqs5+iAEtqK7ORTVwn8Lm4XsHFnicWg9wVQE6s8LqH+7vGXmUoe52+0iJvf+VzfPQQ0COo/TQFWFDb1TJyPp+Iz8V17Tyjyemau4FXnFVMIKBHULHiaBOWUyw9ElxPJ/zF67m4zr0cLnJir9J5+GykH3k7t4H9lQsBPYJKq1lGVuFCyq2o52uQNx7Pxd28eTN5GtZmZGRQMMPaynWbcG2ihYAeQYX1BPFgPb1Z0ZJta+P2XNyysjLydKo85pwDBgyIVt9yuSZAQI+gwnLavMxD+Vzc8rvAYrGUe+yfICdbTjsY7LgiEMCVHkFhQcXKrbSgdjcez8X1hiu+Dzpu3DiqWrWqlMmTJ/Ow1htYHB4QAnoEFRbUaregfC6uZ3xx4PN3331HkD59+nhW4lBGIEAE9AgqVnH5XNwAkTVQHXuVvvYyQ4lD3gZWlbMyGAEtgvK5uAajztkxApoIaBGUz8XVRJOIwqGJvUoj9z6d80Le4agz52kMAjoE5XNxjcGac2EEAkbAJ0H5XNyA8eQEjIChCPgkKJ+LayjWnBkjEDACPgkacG6cgBGIIgKRKrpBgwZZDRs2bB6J8pigkUCZyzAbAn8R0798QdS/h5uoTFCz3Trcnkgi8HK4ieqToHwubiT7msuKYQTCRlSfBLVYLHwubgzfNVz1iCNgOFF9EtTevMpwLq69KuwwAjGBgGFE1SEotWiRAFSYqECBhRHQRyBkomoRdOumLjRn1r3UIoWJqt83rMkIOBAImqhVHFn48lhtNKBfIm3d2JnmvNGWieoLKwPiQvl2ipFpDWgKZ+GKQMBE1SKotayMysVKT/RpRLnrO9LsGamU0pwtqiv+prziRhmPgDZRtQhKwoKWi5XKXRsNEETdkvNnmj0dRL0FTeA5KlAIQZy/ZVKZ/CE0Ka6S/nNTJxo8MCmQNvslqhZBbfKYEyuVHxwmXKfr/r0aUO7a/6LZ0+6mlGZM1EB6h3XNhUByYjXKnNSatm/oSIMHJAbSOK9E1SIo2WwOyyktqIfr/r0aCqJ2oNlTXYmalJRka9mypS01NTXiEghCrBu7CET63vKKlH2k2TjxJsqcKIj6jz/T4P6hEVWLoFZhMXUFVpbi8WBcr73GEfGCgDtHwAUbjFnwAJAWQb1ZTRluf2qszi6i7v120rj//TflHyhFleQXvQsKCix5eXmW3bt3R1xQCRbzIxDpe8sronYuHDlygSZN30ude/6L/n91oVd1DxFZFoslpbi4eHhRUdGviNciqGMOKiypfCrAtcuqdYKY/XfRuCmCmAdLkackpiikDX+fFHCwxAsChw+X0kQQs3foxFSYaRHU2VKS1UoknhSr1xXTYwO/or9N3Uv5TEyFJ7txjECXfrvo4zVFgSBQwWK6J9YiqNVpH3RVTjF1f1IQM3Mf5R9ii+kOKF8zAhoI+CWmykOLoLCYn64/Tj2e/oYypufRr4cuID0PZYFC0BI/CbGnW7t2bapWrRrBxTXF5582MRU8WgTt8cx3lDGTialAY5cRCBCBgImp8tci6K+H2WIqwNhlBAJAIGhiqjJ0CMpDWYUWu4yAHgIhE1MV45OgYpN1KG+XKKjK3f3791Pfvn0pISFBzqkwr7rtttvomWeeIcSVa137xO+GQgcCP3Tw40o333yzTN+kSRN677336NKlS9cSCd+JEycoJSVF6sA9fPiw1IM+8kJ65IP8hLrHf8Q51xV17tmzJ+3cuZNE37qkcS4P88Qff/xR6nXq1IlQFsps0aIFLV++nK5cueKSVl2gPNRJ6d9zzz306aefEn4/VelUDjdstTCMmKqGPgnK+5gKpnI3Ozub2rVrR5s2bXK5SS9cuECrV68m3Mzff/99ubKHz127dkmdzZs3kxXbVULn+PHjNGbMGBo0aBD9/vvvIqTiP8j72muvST3oQwPpkc/9999P69atQ5BDQD4Qyb2uINbWrVupa9eulJGR4dIGR2LhuXz5Mo0ePVrqffXVV466Hj16lF566SVZj6tXrwrNa/8KG9QJdUNMfn4+4ceZRowYQcgTYSYVw4mpcPJJUKXELtFvv/1G06ZNkzfrTTfdJElx8eJF+vnnn6lZs2YSovPnz9OiRYsqWCcZKT5AbOgIb4X/LVu2UGZmpse0p0+fJhCrQiIRANK98sortG/fPlJ/eEikp6fLuqowd/edd96hDz74wD1YXoN833zzjfR7+sDD6MCBA44olP3qq696LW/Pnj2EPB0JzOMJGzEVRExQhYQfFzcsbkSo9evXT1oXi8Uih6EYArd6FgAABkRJREFU3iIccuTIEYJFhd+TPPzww3IoDHJ/++23hGGg0luzZg0VFBSoSxe3SpUqtGDBAiopKSEQdurUqYQwKJ05c4aQFn4QYd68eYT8ca3KgxUW0xUaOHAggqXAynqz2sgbZaAsCKygTCQ+zp07RwcPHhS+8n+UjTrgyjldaWkpZYtRx6233oooM8lCi9sreeFqHBNUE9nHH39czhNxo8NKig6SKTGc1J1j1a1blxYuXEjJycmE9G3atKElS5aQuoHFlIL27t0r83X/eP311+n555+n66+/Xs4Jx44dK4ebZP/bsWMHgRAnT54kDKURjHnjrFmzZHm4rlWrFk2fPp3q16+PS8rLy/P6QMBQFmVgPgmBhaxTp45M5/yBh9GXX37pCBoyZAiNGjVK1hG/PP7oo48SfnHcoWACj3jQvazelQ13c8xH0DAjBjLixgbRBgwYQLfffjvB0ugUm5qaSg0aNHBRTUxMpLvuussRhrwdF3YPyNyhQwdJanuQ9Hfs2FFdEiw3CHrq1Ck6f/68DMfDpH379nKhCWSFYDiOBwEU/vjjDyos9Pwyd6tWrWQZ0IMg7Q033ACviyAP5+FuWloaVa1a1UXngQceIEwLXAL5QgsBJqgWTCRXIpcuXSqtD879SU9Pp/Xr1/sczrpnjdXRG2+80SUY5IOlcQl0uwA5atas6RZKFYhQQSGEgHr16gWV2p2cyAR5oe3wswSGQJXA1ONXe+XKlYTFGMwBgQKGmr179yaQFmRFmD+B5cKQ0FlPZ4iM+SQso3M6+DHfhOtNQGq8VgdL6k169OjhLblWOOaczqSERXVPiLorq+4ex9e+EWCC+sZHxoJUWFCRF+IDWweY63388cf05JNPEvZBRbDff5AFQ1FnRWxdqMUnhLdu3RpOBcH2BcisIuD//PPP1aVcSb7lllsI81m4iMBiDsqEP1yC+WlycrIj+40bN1ZYscWc2BNxHYnY4xUBJqhXaK5FgAzO1qpz585yXgcNxP3yyy/w+hVYkRdeeIGw7YB0ICv2NxGOxFi8wcsA8LsLFqbmzJkjh9TYWlm2bJnc0lF6Dz30kFyYwXASQ3AVjv3M3NxcOUTHg2bKlCmy7hg2Y04M66Z0g3FBUJQt04qPVatWERamUBbqiYfYxIkTRQz/B4MAE1QDNQzhcCMq1cWLF5NYyZMb/fPnz6ePPvpIRUkCOZPZEWH3YN/0vvvuk4smd955p2PFFdFYAU1KSoK3gmDzH6uhsNZ4IwjDbYRBEavDsOTwY46LFVcMPXEN8mMoXr16dWnp33jjDQRLQR533HGH9IfygW2mxo0bO7LAfq6q59ChQx1bPg4F9mgjwATVgAo3/ciRI+UWB9QxZMNqKIiC7Q+EKQFxMbRU185uo0aN5FDUOUz5u3XrRpjLYtFIhTm7WI1VpHMOx1x47ty51LRpU0cw3miaMWOG49qTZ9iwYfTcc895igo4DA8VvMbobaUWFt15pTrgAuI4ARNUs/Nx02OoCOunkmA4OX78eDpy5AhhewHhmJtivgi/uyQnJ9O2bdvkq3IYYiIeeeDm/uSTT6hGjRoI8iggL9Lee++9Mh5kRZl4gaJXr14yTH2A5Bg6433a7t27y6GvigNRVqxYQW+//bbjgaPiQnFRztdffy1xQN2QF9qG4e3atWvl90ARxhIYAkzQAPB68MEH6YsvvnC8sHDo0CGaNGmS3AvFTahWSocPH+41VwyVMQQ8e/aszAd54C0dRVivCUUEyseL7igHczyUiWGyiPL4jzi85YM3gZAG8sMPPxDehHLf2sEwGe/OQgfivrrrLx4VaN68OaFOqBvyQNsmTJhAeMEBrzIiDG8cwaJCn8U/AtoE9Z8VazACjIDRCDBBjUaU82MEDESACWogmJwVI2A0AkxQoxHl/BgBAxFgghoIpqes8GVsLI5AsFCC/UhPeu5hzosySOu+aOOuz9fmRIAJas5+5VaZBAEmqEk6kpthTgSYoObsV26VSRCIC4JiY5ylLZkNg0hwMNplxAVBow0yl88IBIuAqQm6Owq/Scpl8u/ABktGT+lMTVBPDeYwRiCWEGCCxlJvcV3jDoF4JmjcdTY3OPYQYILGXp9xjeMIASZoHHU2NzX2EGCCxl6fcY3jCIH/AAAA///s6n6lAAAABklEQVQDAGsj+x8aDtZWAAAAAElFTkSuQmCC",

    jsonDocument: [],

    docString: "<b>appendText(fileName, content)</b> - HwRaspiZero.File.appendText<br/>Appends content at end of file (file is created when missing), opened and closed inside node, good for log files.<ul><li><i>fileName</i> - Path to file.</li><li><i>content</i> - Text to append, add \"\\n\" for new line.</li><li><i>ok</i> (output) - True when written.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fileName", "content"],
    raspiOptionalInputs: [],
    raspiOutput: "ok",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& n, const std::string& c){ std::ofstream f(n, std::ios::binary | std::ios::app); f << c; return (bool)f; }({fileName}, {content})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_file_write_all({fileName}, {content}, \"a\")", "requires": []}],
    raspiCppImports: ["#include <cstdio>", "#include <string>", "#include <vector>", "#include <fstream>", "#include <sstream>", "#include <filesystem>", "#include <algorithm>", "#include <system_error>"],
    raspiPythonImports: ["import os", "import sys"],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero file helpers, errors are printed and default value returned (same as C++ nodes)\ndef graphlang_file_open(file_name, mode):\n    try:\n        return open(file_name, mode)\n    except OSError as e:\n        print(\"GraphLang File.open\", file_name, e, file=sys.stderr)\n        return None\n\ndef graphlang_file_write_line(file_ref, text):\n    if file_ref is not None:\n        file_ref.write(str(text) + \"\\n\")\n\ndef graphlang_file_read_line(file_ref):\n    if file_ref is None:\n        return \"\"\n    return file_ref.readline().rstrip(\"\\r\\n\")\n\ndef graphlang_file_eof(file_ref):\n    if file_ref is None:\n        return True\n    position = file_ref.tell()\n    if file_ref.read(1) == \"\":\n        return True\n    file_ref.seek(position)\n    return False\n\ndef graphlang_file_read_all(file_name):\n    try:\n        with open(file_name, \"r\", newline=\"\") as file_ref:\n            return file_ref.read()\n    except OSError as e:\n        print(\"GraphLang File.readAll\", file_name, e, file=sys.stderr)\n        return \"\"\n\ndef graphlang_file_write_all(file_name, content, mode):\n    try:\n        with open(file_name, mode, newline=\"\") as file_ref:\n            file_ref.write(str(content))\n        return True\n    except OSError as e:\n        print(\"GraphLang File.write\", file_name, e, file=sys.stderr)\n        return False\n\ndef graphlang_file_remove(path):\n    try:\n        os.remove(path)\n        return True\n    except OSError:\n        return False\n\ndef graphlang_file_list_dir(path):\n    try:\n        return sorted(os.listdir(path))\n    except OSError as e:\n        print(\"GraphLang File.listDir\", path, e, file=sys.stderr)\n        return []\n\ndef graphlang_file_mkdir(path):\n    try:\n        os.makedirs(path, exist_ok=True)\n    except OSError as e:\n        print(\"GraphLang File.mkdir\", path, e, file=sys.stderr)\n    return os.path.isdir(path)\n",

});
