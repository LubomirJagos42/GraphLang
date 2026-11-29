#!/usr/bin/env python3
"""
Example UI side (subscriber) for demo Demo.ZeroMQ.Publisher_random_string_1.

The GraphLang program (generated C++ or Python) is the backend, it publishes 2-frame messages
[topic, data] on tcp://*:5556 every second:
    "random" -> random number in [0, 100) as string
    "text"   -> "Hello from GraphLang"
Any UI (Qt, web page via websocket bridge, another GraphLang program using ZeroMQ subscribe + recvString)
can subscribe to these topics, so UI is decoupled from backend.

usage: python3 Demo.ZeroMQ.Publisher_random_string_1.client.py [endpoint] [messages count]
"""
import sys
import zmq

endpoint = sys.argv[1] if len(sys.argv) > 1 else "tcp://localhost:5556"
count = int(sys.argv[2]) if len(sys.argv) > 2 else 0     # 0 = forever

context = zmq.Context(1)
socket = context.socket(zmq.SUB)
socket.connect(endpoint)
socket.setsockopt_string(zmq.SUBSCRIBE, "random")
socket.setsockopt_string(zmq.SUBSCRIBE, "text")
socket.setsockopt(zmq.RCVTIMEO, 5000)

received = 0
try:
    while count == 0 or received < count:
        try:
            topic, data = socket.recv_multipart()
        except zmq.Again:
            print("no message within 5 s")
            continue
        print(f"{topic.decode('utf-8')}: {data.decode('utf-8')}")
        received += 1
finally:
    socket.close(linger=0)
    context.term()
