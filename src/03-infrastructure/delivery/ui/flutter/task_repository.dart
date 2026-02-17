import 'dart:convert';
import 'package:http/http.dart' as http;

import '../../../../02-application/dtos/task.dto.dart';

class TaskRepository {
  final String baseUrl;
  final http.Client client;

  TaskRepository({required this.baseUrl, required this.client});

  Future<List<BaseTaskDTO>> getAllTasks({String? status, int limit = 20, int offset = 0}) async {
    final params = <String, String>{};
    if (status != null) params['status'] = status;
    params['limit'] = limit.toString();
    params['offset'] = offset.toString();

    final uri = Uri.parse('$baseUrl/tasks').replace(queryParameters: params);
    final response = await client.get(uri);

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      final tasks = data['data']['tasks'] as List;
      return tasks.map((json) => BaseTaskDTO.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load tasks: ${response.statusCode}');
    }
  }

  Future<BaseTaskDTO?> getTaskById(String id) async {
    final response = await client.get(Uri.parse('$baseUrl/tasks/$id'));

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return BaseTaskDTO.fromJson(data['data']);
    } else if (response.statusCode == 404) {
      return null;
    } else {
      throw Exception('Failed to load task: ${response.statusCode}');
    }
  }

  Future<BaseTaskDTO> createTask(CreateTaskRequestDTO request) async {
    final response = await client.post(
      Uri.parse('$baseUrl/tasks'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode(request.toJson()),
    );

    if (response.statusCode == 201) {
      final data = json.decode(response.body);
      return BaseTaskDTO.fromJson(data['data']);
    } else {
      throw Exception('Failed to create task: ${response.statusCode}');
    }
  }

  Future<BaseTaskDTO> updateTaskStatus(String id, UpdateTaskStatusRequestDTO request) async {
    final response = await client.put(
      Uri.parse('$baseUrl/tasks/$id/status'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode(request.toJson()),
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return BaseTaskDTO.fromJson(data['data']);
    } else {
      throw Exception('Failed to update task status: ${response.statusCode}');
    }
  }

  Future<BaseTaskDTO> completeTask(String id) async {
    final response = await client.post(Uri.parse('$baseUrl/tasks/$id/complete'));

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return BaseTaskDTO.fromJson(data['data']);
    } else {
      throw Exception('Failed to complete task: ${response.statusCode}');
    }
  }

  Future<BaseTaskDTO> cancelTask(String id) async {
    final response = await client.post(Uri.parse('$baseUrl/tasks/$id/cancel'));

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return BaseTaskDTO.fromJson(data['data']);
    } else {
      throw Exception('Failed to cancel task: ${response.statusCode}');
    }
  }

  Future<void> deleteTask(String id) async {
    final response = await client.delete(Uri.parse('$baseUrl/tasks/$id'));

    if (response.statusCode != 200) {
      throw Exception('Failed to delete task: ${response.statusCode}');
    }
  }
}
