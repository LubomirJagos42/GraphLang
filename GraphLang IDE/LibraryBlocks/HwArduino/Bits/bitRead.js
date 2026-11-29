/**
 *  @author LuboJ
 *  @description Arduino bitRead() - Returns bit (0 or 1) of number, bit 0 is least significant.
 *  C++: bitRead(value, bit)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} value - input port
 *  @param {int} bit - input port
 *  @returns {int} result - output port
 */
HwArduino.Bits.bitRead = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Bits.bitRead",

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
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number to read from.";
        // bit
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bit");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Bit position, 0 is least significant (rightmost) bit.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Bit value 0 or 1.";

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
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M27,21L36,21L36,35L27,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":31.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M37,21L46,21L46,35L37,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":41.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M47,21L56,21L56,35L47,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":51.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M58,28L72,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,24L72,28L68,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Bits');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Bits","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'bitRead');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"bitRead","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdB3RU1db+JgQIggFECUGUBBDEwv8LCi7KQoNAkCWSPKQqSrFiCREXIk06KipPQBEjgiJPygJE6RAXVaUpqDSpSUAMRCTUlzbvfsfcYTKZTO70kp2VfU/d55z7nflmn3bvhJnlTxAQBAIWgTDInyAgCAQsAkLQgO0aaZggAAhB5VMgCAQwAkJQ/3WO1CwIlIqAELRUiCSDIOA/BISg/sNeahYESkUgpAl6zz33QCT0MSj1Ux7EGUKaoEHcL9J07yIQNKWXCYL+9NNPEAk9DIKGZW40tEwQ1A18RFUQ8CsCQlC/wi+VCwKOERCCOsZHUgUBvyIQggT1K55SuSDgUQSEoB6FUwoTBDyLgBDUs3hKaYKARxEQgnoUTilMEPAsAkJQz+JZxkuT2/c0AkJQTyPqZnk8UFGjRg1UqlSpmERGRiIxMRH79+8vUsvFixfRoUMHNGzYEKdPn1Zp+fn5WLBgATZt2qTCcglOBISgAdpvdevWRf/+/YvI3XffjVWrViEuLg47d+502PLVq1fjqaeewoULFxzmk8TARkAIGqD907p1a8yYMaOIbN26FV988QXOnz+PDz74AHl5ear1VapUwdq1a3Ho0CHUqlVLxcklNBAQggZZP5K4derUUUPZq1evBlnrpbnOImCcoM6WLPm9gsCVK1eQk5ODypUrIzw8XNVhOwcdOHAgunXrptLock7LuS0jsrOzMXz4cERHR6s5LsvhkPn7779nskiAISAEDbAOcdSczMxMjBkzBmfOnMGAAQMQERFhN/uzzz6L5ORklUZ3zpw5iImJAYncu3dvTJs2DXTnz5+PkSNH4rfffkN8fDw4hFZKcgkYBISgAdMVRRvy5ZdfKgtnvZrLhaOlS5eCaZ07dy6qYBW677770LJlSxVD95FHHkH16tVx8OBBbNu2DSNGjMC7776LhIQEvP7661iyZImyyLLiqyALqIsQNKC641pjSEbbVdy2bduqhaG+ffti1qxZMJvN1xSc8O3Zswcc6uoqrVq1wqlTpzBs2DA9StwAQUAIGiAdYdsMLgZZVnELV3O5dbJ3716QvG+88QZ+/vlnWzWH4UaNGinLSosZFRUFEjMlJQUZGRkO9STRfwgIQf2HvUs1169fH9zfvHz5MtatW+dUGdyO4eGFiRMnqkWi3bt346WXXsJtt90GfiH8/vvvTpUnmb2PgBDU+xh7vIbbb79dlcl9T+Vx4sJV28GDB+Po0aM4ceIEZs+ejWbNmmHXrl1q4Yl7rE4UJ1m9jIAQ1MsAe6P4AwcOqGKbNGmiXKOXTz75BLVr10ZqaqpSqVmzJnr16gUOndu0aaP2VrmNoxLlEhAICEEDohuMNyItLQ3cNqlQoQJatGhRqqJ+2ogZSehLly7hq6++Qm5uLqOUcF+Vi0YcApcvX17FyaUQAT87QlA/d0BJ1W/ZsgWDBg0qIo899hgaN26Mw4cPY8iQIWjevHlJ6mpbhQcZ3n//fSxbtgznzp1D06ZN8fjjj6vjgtxiIVFJ9ocffhhc2X3++efBQw0lFioJPkdACOpzyI1VqM8POUfUZeXKlcpqchWWq7gmk6nEwrgXmpSUhB07dqhh7Pbt20HrOGXKFHCRiKvB/fr1A0lZsWJFteDEE0glFigJfkFACOoX2EuulG/Cz8rKAueCtsLhKeePnTp1Qrly5SyFcGhqe1ieZBw3bhyow3I6duyo8vPgAxeJOFRmPGXjxo1qFddkKpnwSlkuPkdACOpzyKVCQcA4AmWaoMZhkpyCwDUEeDzy2LFj1yK86BOCehFcKTo0EZg3bx64LcWjkd4mqhA0ND9Dclc+QIAPz3ubqA4JymNhPrhPqUIQCGoEvElUhwR99dVX0a5dO/XyqaBGUBofcAiEYoO8QVSHBCWIfIZQiEokRAQBYwh4kqilEpRNiqjXSD3sK0QlGiKCgDEEPEFUQwStN3c1ar/+NirGNhSiGusbySUIWBBwh6iGCIr8AlSN/xfqf7YK0UPfEqJaoBePIGAcAVeIaoigBXkFMOflo0Bzq7ZPQOwnKxA9ZBIqxtxmz6Iab7HkFATKIALOENUQQc2aBTXnm0FLSteshSPbJyL2429RK3miELUMfsjklosjUG/2GlTr3LN4QgkxRohqjKCa5TQXWlC6ZqtwZLuuqDtjOaKSxqNCXbGoJfSFRJcBBMKjbkXNF0YhZtYqVO3Uw/AdOyKqMYIWaENcWtBC11zootBlODIuATHTlyHqZRK1gWXoGxMTo55h5FMavhbDCEnGoEYgYD5XhXwoH60R9XmNqB+vRNV494hqjKCa9aTlLNBcCv0U+in0U5RfayS00XBQ93jwNl5a7kcE+PmnkAsWMRe41SJjBNWsJ62kWXOtraZ1OHv9UqS9nIjM6aOQk3YYfMUjX458/Phx9XN5/OkBX4uryPj6G9nf9bmKU6DoBcrnSudDTsZxZM4chxODHkH2mkWGYXriiSewefNmTJo0CbGxsUrPGEE1y2m2mnf+8+2gDXu1+PMaMdMHa8T8cDRy0q8Rc8OGDejRw7h5V62RiyAQxAjkpB/TiDkeaS91QfZa94ipwxCmexy5/GYwayu3ZlrQQjc7dRkyhjyGszPHaMQ8YrGYoURMd7+ZbTGtOGYJ3BHb8jzdPtvyJewcAumDu+LC+sWGlexZTFtlYwTVLGVBoQXN/u5rZAztjrOzxiInIzSJaQuShAUBAwgYzmKEmHphxgiqLfxc3LgcJ9/oiayUccgVYur4iSsIGEbAGWLqhRoi6KkRvZE1ezxyTx4NyaGsDoa4nkOAix38bVK+KnTFihWeKzgIS3KFmPptGiKoEFOHS1wjCOTn52Ps2LE4cuSIeocvf+5w0SLjiyZG6giGPO4QU7+/Ugmqb5eE0uKPfvPieg8Bk6noKzz5Lt6yQlJPEFPvGYcE5T6mEJNQiTiDAN/Zm5ycXEyFJF24cGGx+FCJ8CQxdUwcElT2MXWYxHUWgfj4ePDt97Z63IQPNUvqDWLquDkkqJ5J3OIIcA+Sv2NCob94DmMxuefOYP+gdtjT4w4l9DPOmHbJudgmto1Cf8k5vZfCBSJ7JKUlDQWSepOYeq8IQXUknHBPnz6tTknxR3SdUCuW9crR33DglY7IOfuHJY3+wyN6wh2Seqp9lka54QlFkvIHqLhKPcnqSJ4bEDlUFYI6hKd4IrcMeE4yPT29eKKTMWdWzUPBf6+iyh334e65O3HHzI2ocGO0Iuwf899zsrR/snuyff+U6P7VPZK6X7+nS5g8ebLlrKyny7YtTwhqi4iDMBfNuLfnIIvhJFrIS/u2q/zX/38bhEVch/LVb0KNDr1UXO7ZUyi4eln5jV7cad/y5csRFxcHbx3c57DW3n0wfsKECfaSJE5DQAiqgeDsf58+fbB4sfEzl/bKzzuXibwL51RSRJ36yuVF9+dkZiD/yiVGOS2utG/q1KnqN0SdrswDCvw5xYKCAg+UFHpFCEGd7FMSMyUlxUkt57OTvCSxs5q+ap+z7ZL8riEgBHUCN74XuHPnzk5o+DarO+1LSkpSv8rt2xb/U1tiYiLCwuSj+A8aRa/+RaVoWyTkRwS6dOmC1NRUcEvGG2Jvu4W3y/jhw4fTK2IHASGoHVACISr8+uoIr14zEJridhu458nFINuCSE6u8NrGS/gaAkLQa1j41EfykYSs9GrGETpKdH+FmnVQrlJlFRfMFyGne70nBHUPP5e1y2tbKpXvaK70L/y8WW2pcOsla+1/VFz5G2urrRcVCNKLkNP9jhOCuo+hyyXc1OlxhFWMwMV9O/DLk/di33Nt1SEFHlaI7p3scrmGFL2cafXq1bA3rB02bBhkWGscfCGocaw8nrNSvTtx+7/XqNNDeuEkZ4PxX6lDC3pcsLl8HpSHJmzbzTln9+7dbaMl7AABIagDcBwlcbvlypUryMrKUqdvHOV1lMahbuMZG/B/C/YpoZ9xjnSMpHmqfUbqspfHZCr6PCjJKZbTHlKO44SgjvGRVBcQ4POgQ4cORXh4uJJRo0bJsNYFHKkiBCUKIh5HoF27dtixY4eShIQEj5cf1AU60XghqBNgSVZBwNcICEF9jbjUJwg4gYAQ1AFY7j56ZVv0f0cnwh2xLc/T7bMtX8L+R0AI6v8+kBYIAiUiIAS1A407h8WDUdcOBBIVIAgIQQOkI6QZgoA9BISg9lCROEEgQBAQggZIR0gzBAF7CAhB7aEicUGJQCg2Wggair0q9xQyCAhBQ6Yr5UZCEQGHBF2wYEEo3rPckyAQNAg4JCjfEsdDz0LUoOlPaWiIIeCQoLzXgwcPIgCIyqaICAJlDoFSCUpEIuo1ghCVSIgIAr5FwBBB681djdqvv42KsQ2FqL7tH6mtjCNgiKDIL0DV+H+h/merED30LSFqGf/QyO37DgFDBC3IK4A5Lx8Fmlu1fQJiP1mB6CGTUDHmNrGovusrf9Uk9foRAUMENWsW1JxvBi0pXbMWjmyfiNiPv0Wt5IlCVD92oFQd2ggYI6hmOc2FFpSu2Soc2a4r6s5Yjqik8ahQVyxqaH9c5O58jYAxghZoQ1xa0ELXXOii0GU4Mi4BMdOXIeplErWBZegbExODxo0bq1dTuvsGAGf1fQ2m1CcIeBoBYwTVrCctZ4HmUuin0E+hn6L8GmmhjYY93VApTxAogwjAGEE160kradZca6tpHc5evxRpLycic/oo5KQdRqNGjcC3ix8/fhz79+/32s/aOXqDQVnsULnn0ELAGEE1y2m2mnfSWurh8xox0wdrxPxwNHLSrxFzw4YN6NGjR2ihJXcjCPgYgTAj9dFSmrWVWzMtaKGbnboMGUMew9mZYzRiHrFYTCGmEUQljyBgDAFjBNUsaEGhBc3+7mtkDO2Os7PGIidDiGkMZsklCLiGgDGCags/Fzcux8k3eiIrZRxyhZiuoV1ESwKCQOkIGCLoqRG9kTV7PHJPHpWhrIbpwIEDUalSJSUrVqzQYkr/54KZrkN9Ww3+Utq0adOwd+9eS9LFixfRoUMHVY+ua8+98847MW7cOGRnZ1t0A8Fz+vRpNGzYULWfLsOB0K5gaoMhggoxvdulu3btwr333os333wT/G1NZ2s7evSo+rHcVq1aIS0tzVl1yR/ACJRKUH27RBZ/vNOLtJL81WmSzN0aDh8+jM8//9zdYkQ/gBBwSFAOy4SYnuktPvTOYSwlJSXF6UKvu+46bNu2DdS3Fg4bhwwZYinvu+++w4ULFyxh8dhDIHjiHBJU9jFL78gCbQFt4cKFqFevnpprRUdHY/jw4cXmg/yy0+eP+hyU89ebbroJmzdvVhVdvnwZLVu2VOUwTUWWcqlatSoSExNBAjPrH3/8oUhMvy4nT55E3759ERkZqcq+8cYb8cILL4Dxeh7dNZvN2LJlC7p06WLJz3bzvkrS4bDcGgPW89prrxXDQK9DXOMIhBnPKjntIcDh6ZNPPgkSg+l///03w7a9XwAABsFJREFU3nvvPXTu3Bm0bozzpmRmZuLTTz8Fyc16OCUhQeinpKamqvntokWLkJubyyhcunQJn332GVq0aIHdu3erOP3y9ddfo2PHjli3bp0lP9N4X9SJj48vMs9lmYMHD4Y1BoybPn26KufPP/+kuoiLCAhBXQROVzt27Bg++ugjcC7JI41cqGHazp071VFHWiSG7QlJfObMGbRp00Yl0wrqw1imqcjCCwmoW1daNF3q1q2rCFqYDd27d0dERIQK0kImJyeD5KpWrRqWL1+u2kmX4aysLCQlJeH8+fMq/19//aUWmzgqaNCgAfbs2aOsMReeWDczcZ67du1aepVwSK0P2VkmyyYWP/74o7LWOTk5Kp9cXENACOoabhatZ555RlmPcuXKgU/uTJgwARUqVFDpnL/zQ68CXr6UL18eU6ZMUQTVq1q1apV6qojhQYMGoX379mA76bLdjOcXCclE/w033IDt27crUv7yyy9qi4TxHIbTqtJP0Qmdl5eHefPmQf8SGjVqlKWOJk2aYMyYMcwu4gYCoUdQN8BwRfWBBx6AyWSyqHKIedddd6nwiRMnigwHVaSHL/wy4JD6+PHjIAlJQL2KH374Qfeqx/0sAc3TvHlz7QpFrq1btyq/9YXzSq4sk4A9e/a0SzZayiNHjig1Wv/7779f+fULt46ioqL0oLguICAEdQE0a5Xw8HDrIBiuXLmyiuOwlHNEFXDzQgJw+MsyafFiY2NViRxC8oCDbT0kD4emKpN26datmxpy6kNjhrVo9c+hsPJoF84Zn3vuObVAxAMQTz/9NDgv5bBXSy7yf/XqVXCIzshq1aqhZs2a9FqEdfELxBIhHqcREII6DZlxBZPJBA49jWuUntNkMoHDR+53khTU4Dy4T58+FrIwzhnhUJXDVA5d+/Xrh7lz54KE5GovrfLGjRsxevRoh0XS4vLLwmEmSXQaASGo05AVVbDdc+SHnaukzFWlShXwQ06/p6VZs2bgApBe7r59+/D222+DRGMcrXjt2rXpVbJ48WI1t7TeQ9X9c+bMUcN0bvdw0YcKXOz69ddf1byWw+GwsOIfFdZxyy23MLvaUrGdb7N8Ia2Cx+VLcdRdLqpsKn7zzTdFtiP4gm9+sIlGnTp1cPPNN9PrcTGZTBgwYABIVL3w2bNng4s+DJtMJrRu3ZpeJXywXXm0C79EevXqZRnyfvvtt1osLAtKDMTExIB7rPQzv7U+4yj8Aqpfvz69ivzbtQUmFSi8cA7MIXNhUBwXEBCCugCatcqSJUswefJk9QHlXI6HFHSrwWFnjRo1rLMX85tMJjVvZQLnlwcOHFCE160w40sSrrq+9dZbllVj6uttoc5DDz0E3YrOmDEDa9asAcnGvVF9q4QE17dQuMBFPcqmTZvUwX1awalTp6otGsZTOJylazKZ1EP5unUdO3as2j9lOleDuarLfCKuIyAEdR07NSzkMG/ixIkgWbh3qK+IPvjgg9BPDDmqgvo6QZivf//+aoFm5syZDJYq1LUe6q5cuRLLli1TerSCXOHlPJh7oV27dsX111+PRx99VB1s4ByW5GPbqcD9WLab/vT0dHWQgWkjR460fIkwjdaURKc/Li5OPUlDP+vgCSRa1rZt26ovDi5uMU3ENQSEoK7hprS4Srl06VL141L8sDOSLs/d8uSOPkRkvCPhSZwXX3zRsqBE0hqxoCzTZDKBhw04Z2SYwv1QfXWVZOSqb6dOnSzlk7AJCQnglwm3QqhDYXt5Wqhfv36WvNwD5RcA90WbNm3KbODQlVtIDJhMJrzyyitqYYnHARnH9vN+iE1pIwjmFykZASFoydiUmMKTMxz68SQOrc748ePVUT/G8cgfw/yQWhdA0jKdQn3rNOZ955131EIL08+ePQsOD2mJOBRlHOvia0et9XQ/ibV+/Xo1zGZePr5GYunpfO0ph+J8XpTpdOfPn6/OD+t5dJf7lh9++KGlLdyq4eGLW2+9VRGa+lw11uee1OPeK08wcd+U6Ww/74fPgB46dEi1i26tWrWYXcQJBAwT1IkyJasgIAh4CAEhqIeAlGIEAW8gIAT1BqpSpiDgIQSEoB4CUooRBLyBgBDUG6h6uEwpruwiIAQtu30vdx4ECAhBg6CTpIllFwEhaNnte7nzIECgTBCUG/wi96iHtkMJB1/wy991lAmC+htkqV8QcBWBkCYoD3WL/OSX32b1Je6ufviDQS+kCRoMHSBtFAQcISAEdYSOpAkCfkagLBPUz9BL9YJA6QgIQUvHSHIIAn5DQAjqN+ilYkGgdASEoKVjJDkEAb8h8D8AAAD//wOJSJQAAAAGSURBVAMAAqe6fx7Mwp8AAAAASUVORK5CYII=",

    jsonDocument: [],

    docString: "<b>bitRead(value, bit)</b> - HwArduino.Bits.bitRead<br/>Returns bit (0 or 1) of number, bit 0 is least significant.<ul><li><i>value</i> - Number to read from.</li><li><i>bit</i> - Bit position, 0 is least significant (rightmost) bit.</li><li><i>result</i> - Bit value 0 or 1.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value", "bit"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "bitRead({value}, {bit})", "requires": []}],
    arduinoPythonTemplates: [{"code": "(({value} >> {bit}) & 1)", "requires": []}],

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
