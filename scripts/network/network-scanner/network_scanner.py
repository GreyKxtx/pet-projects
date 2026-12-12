#!/usr/bin/env python
import scapy.all as scapy
import argparse

def get_argument():
    parser = argparse.ArgumentParser()  # экземпляр класса OptionParser
    parser.add_argument("-t", "--target", dest='target', help="IP or range IP")
    (options) = parser.parse_args()
    return options

def scan(ip):
    arp_request = scapy.ARP(pdst = ip)
    broadcast = scapy.Ether(dst= "ff:ff:ff:ff:ff:ff")
    arp_request_broadcast = broadcast/arp_request
    answerd_list = scapy.srp(arp_request_broadcast, timeout=1, verbose=False)[0]


    clients_list = []
    for element in answerd_list:
        clients_dict = {"ip":element[1].psrc,"mac":element[1].hwsrc }
        clients_list.append(clients_dict)
    return clients_list

def print_result(results_list):
    print("------------------------------------------------------------\nIP\t\t\tMAC Addres\n------------------------------------------------------------")
    for client in results_list:
        print(client["ip"] +"\t\t" + client["mac"])

options = get_argument()
scan_result = scan(options.target) # /24 - all ip in network
print_result(scan_result)